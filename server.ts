import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy initialization for GenAI client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not defined.');
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // API Route: Generate Content
  app.post('/api/generate', async (req, res) => {
    try {
      const { category, title, elements, durationMinutes, sources, preacherName } = req.body;

      if (!title || typeof title !== 'string') {
        res.status(400).json({ success: false, error: 'عنوان المحتوى مطلوب' });
        return;
      }

      const categoryLabels: Record<string, string> = {
        khutbah: 'خطبة جمعة متكاملة',
        lecture: 'محاضرة إسلامية شاملة',
        exhortation: 'موعظة مؤلمة ومؤثرة',
        reflection: 'خاطرة إيمانية لطيفة',
        story: 'قصة إسلامية مع العبر والدروس',
      };

      const categoryName = categoryLabels[category] || 'محتوى إسلامي';

      const systemInstruction = `أنت عالم وخطيب وفصيح متخصص في كتابة وصياغة الخطب والمحاضرات والمواعظ والخواطر والقصص الإسلامية رفيعة المستوى بالأدب العربي الفصيح.
المطلوب منك صياغة ${categoryName} للخطيب/الواعظ "${preacherName || 'الواعظ'}".

شروط التنسيق والصياغة:
1. صياغة اللغة: لغة عربية فصيحة، راقية، متينة، خالية من الأخطاء اللغوية والنحوية.
2. الضبط والتشكيل: ضبط التشكيل التام للآيات القرآنية الكريمة والأحاديث النبوية الشريفة.
3. التقسيم الهيكلي:
   - للخطبة: يجب تقسيمها بوضوح إلى (المقدمة والحمدلة، الخطبة الأولى، جلسة الاستراحة، الخطبة الثانية، الخاتمة والدعاء).
   - للمحاضرة: تقديم، محاور رئيسية رقمية (المحور الأول، الثاني...)، تطبيقات عملية، خاتمة.
   - للموعظة/الخاطرة/القصة: مقدمة مشوقة، صلب الموضوع، الدروس والعبر، خاتمة مؤثرة.
4. المدة الزمنية المستهدفة: ${durationMinutes || 15} دقيقة (طول النص يناسب هذه المدة بحوالي 120-150 كلمة لكل دقيقة إلقاء).
5. المصادر المطلوبة: التركيز على الاستشهاد من ${sources?.length ? sources.join('، ') : 'القرآن الكريم، صحيح البخاري، صحيح مسلم، كتب التفسير والسيرة'}.
6. العناصر المطلوبة تضمينها: ${elements?.length ? elements.join('، ') : 'لا يوجد عناصر إضافية محددة'}.
7. العنوان: قم بابتكار "عنوان محسّن" بليغ وجذاب ومناسب للموضوع بناءً على العنوان الذي أدخله الواعظ: "${title}".`;

      const prompt = `يرجى إنشاء الـ ${categoryName} بـ الموضوع الأساسي: "${title}".
قم بتنفيذ طلب الواعظ بأعلى جودة بلاغية وعلمية، مراعياً الهيكل والدقة المصدرية والتشكيل الدقيق للآيات والأحاديث.`;

      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              enhancedTitle: {
                type: Type.STRING,
                description: 'العنوان البليغ المحسّن للخطبة أو المحاضرة',
              },
              bodyText: {
                type: Type.STRING,
                description: 'النص الكامل والتنسيق للخطبة/المحاضرة/القصة مقسمة بفقرات واضحة',
              },
            },
            required: ['enhancedTitle', 'bodyText'],
          },
        },
      });

      const responseText = response.text || '';
      const parsedData = JSON.parse(responseText);

      res.json({
        success: true,
        enhancedTitle: parsedData.enhancedTitle || title,
        bodyText: parsedData.bodyText || '',
        suggestedDuration: durationMinutes || 15,
      });
    } catch (err: any) {
      console.error('Error generating sermon content:', err);
      res.status(500).json({
        success: false,
        error: 'حدث خطأ أثناء معالجة وإعداد المحتوى. يرجى المحاولة مرة أخرى.',
      });
    }
  });

  // API Route: Regenerate / Enhance Specific Paragraph or Title
  app.post('/api/enhance', async (req, res) => {
    try {
      const { text, mode } = req.body;
      const ai = getGenAI();

      let systemPrompt = 'أنت مصحح ولغوي فصيح للمحتوى الإسلامي.';
      if (mode === 'title') {
        systemPrompt = 'قم بتحسين وتجميل وإضفاء البلاغة على العنوان الإسلامي المحدد في جملة واحدة راقية.';
      } else if (mode === 'proofread') {
        systemPrompt = 'قم بمراجعة النص وتدقيقه لغوياً ونحوياً وتشكيل الآيات والأحاديث دون تغيير المعنى الأصلي.';
      } else if (mode === 'expand') {
        systemPrompt = 'قم بتوسع وتوضيح الشواهد والأمثلة والنقاط في هذا الجزء من النص لإثرائه بالفوائد.';
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: text,
        config: {
          systemInstruction: systemPrompt,
        },
      });

      res.json({ success: true, result: response.text });
    } catch (err: any) {
      console.error('Error in enhance route:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mueen Al-Wa'idh server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

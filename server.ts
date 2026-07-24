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

  // API Route: Smart Title Validation
  app.post('/api/validate-title', async (req, res) => {
    try {
      const { title, category } = req.body;

      if (!title || typeof title !== 'string' || !title.trim()) {
        res.json({
          status: 'unclear',
          message: 'يرجى إدخال عنوان واضح ومفهوم للموعظة.',
        });
        return;
      }

      const trimmedTitle = title.trim();

      // Quick offline/regex check for obvious profanity
      const profanePattern = /(خرة|قحبة|كس|سكس|طيز|شرموط|ابن كلب|كلب|حمار|منيوك|غبي|زايد|تيز|زب|قحب)/i;
      if (profanePattern.test(trimmedTitle)) {
        res.json({
          status: 'profane',
          message: 'ألفاظ غير مناسبة',
        });
        return;
      }

      const systemInstruction = `أنت خبير ومحكم لغوي وتربوي مكسف لتقييم عناوين الخطب والمواعظ والمحاضرات والدروس الإسلامية.
المطلوب منك تحليل العنوان الذي أدخله الواعظ وتصنيفه بدقة متناهية إلى واحدة من الحالات الأربع التالية:

1. "valid": إذا كان العنوان واضحاً، بليغاً، مناسباً، ومحدد الفكرة كموضوع خطبة أو درس أو قصة أو خاطرة إيمانية.
2. "unclear": إذا كان العنوان غامضاً جداً، أو عاماً للغاية من كلمة واحدة مبهمة (مثل: "خطبة"، "كلمة"، "موضوع"، "مهم"، "دين"، "جميل").
3. "invalid_topic": إذا كان العنوان لا يصلح مطلقاً كخطبة أو موعظة (مثل: مواضيع سيارات، تقنية، رياضة تنافسية، أسماء ألعاب، خزعبلات، أو أحرف عشوائية بلا معنى).
4. "profane": إذا كان العنوان يحتوي على سب، شتم، ألفاظ خادشة، أو بذاءات.

إذا كانت الحالة "invalid_topic"، اقترح 3 عناوين إسلامية بليغة وبديلة مقترحة متعلقة بالأخلاق أو الإيمان.

أخرج الإجابة فقط بتنسيق JSON بالشكل التالي:
{
  "status": "valid" | "unclear" | "invalid_topic" | "profane",
  "message": "رسالة التوضيح المناسبة للخطيب",
  "suggestedTitles": ["عنوان مقترح 1", "عنوان مقترح 2", "عنوان مقترح 3"]
}`;

      const prompt = `العنوان المدخل: "${trimmedTitle}"\nنوع المادة: "${category || 'khutbah'}"`;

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
              status: {
                type: Type.STRING,
                description: 'حالة تقييم العنوان: valid أو unclear أو invalid_topic أو profane',
              },
              message: {
                type: Type.STRING,
                description: 'رسالة التوجيه والتحليل',
              },
              suggestedTitles: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'عناوين إسلامية مقترحة بديلة في حال كان العنوان غير مناسب',
              },
            },
            required: ['status', 'message'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json({
        status: parsed.status || 'valid',
        message: parsed.message || '',
        suggestedTitles: parsed.suggestedTitles || [],
      });
    } catch (err: any) {
      console.warn('Fallback validation due to error:', err);
      // Fallback check
      const trimmed = (req.body.title || '').trim();
      if (trimmed.length < 3 || ['خطبة', 'درس', 'كلام', 'موضوع'].includes(trimmed)) {
        res.json({
          status: 'unclear',
          message: 'العنوان الذي أدخلته عام جداً ولا يحدد فكرة الخطبة.',
        });
      } else {
        res.json({ status: 'valid', message: '' });
      }
    }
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

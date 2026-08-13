import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { clientDescription, serviceName, budgetRange, company } = await req.json();

    if (!clientDescription || clientDescription.trim().length === 0) {
      return NextResponse.json({ error: 'Client project description is required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === '' || apiKey === 'MY_GEMINI_API_KEY') {
      return NextResponse.json({
        summary: `প্রজেক্ট ব্রিফ - ${company || 'বাংলাদেশি ব্যবসা'}: ${serviceName || 'ওয়েবসাইট ডেভেলপমেন্ট'} এর জন্য কাস্টম সমাধান।`,
        recommended_category: serviceName || 'অনলাইন শপ / ই-কমার্স',
        suggested_sitemap: ['হোমপেজ', 'পণ্য / সার্ভিস তালিকা', 'আমাদের সম্পর্কে', 'বিকাশ/নগদ পেমেন্ট ও চেকআউট', 'যোগাযোগ'],
        suggested_features: [
          'মোবাইল-ফ্রেন্ডলি আধুনিক রেসপন্সিভ ডিজাইন',
          'বিকাশ, নগদ, রকেট পেমেন্ট গেটওয়ে',
          'কাস্টমার অর্ডার ও ট্র্যাকিং ড্যাশবোর্ড',
          'বাংলা ও ইংরেজি ভাষা সুইচার',
          'হোয়াটসঅ্যাপ ও কল বাটনে সরাসরি যোগাযোগ'
        ],
        tech_stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Supabase PostgreSQL', 'bKash Merchant API'],
        estimated_timeline: '৩ - ৭ কর্মদিবস',
        estimated_cost_range: budgetRange || '৳৮,৫০০ - ৳২৪,০০০ BDT',
        discovery_questions: [
          'আপনার ব্যবসার ব্র্যান্ড কালার এবং কোনো পছন্দের লোগো বা ডেমো ওয়েবসাইট আছে কি?',
          'অর্ডার ডেলিভারির জন্য ক্যাশ অন ডেলিভারি (COD) অপশন রাখতে চান কি?',
          'মাসিক মেইনটেন্যান্স বা ডোমেইন হোস্টিং রিনিউয়াল সাপোর্ট লাগবে কি?'
        ],
        quotation_summary: 'ইউআই ডিজাইন, ফ্রন্টএন্ড, বিকাশ পেমেন্ট ইন্টিগ্রেশন এবং এসইও অপটিমাইজেশন সহ আনুমানিক কোটেশন।',
        notice: 'AI-generated draft — requires human review.'
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const prompt = `
      You are a senior technical solutions architect at PartnerHub Bangladesh, a digital agency providing website development and online store creation for Bangladeshi businesses.
      
      Client Details:
      - Company: ${company || 'Not specified'}
      - Requested Category: ${serviceName || 'Website Development'}
      - Target Budget: ${budgetRange || 'Flexible BDT'}
      - Project Description: ${clientDescription}

      Generate a technical project brief and BDT estimate suitable for the Bangladesh market. Include bKash/Nagad integration, mobile responsiveness, and realistic BDT pricing. Return response in Bengali or clear English.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are a professional web agency tech lead in Bangladesh. Return high-quality, realistic proposals in structured JSON format.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: '2-3 sentence executive summary of the project' },
            recommended_category: { type: Type.STRING, description: 'One of the agency website categories' },
            suggested_sitemap: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Recommended website pages or views'
            },
            suggested_features: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Key technical and functional features'
            },
            tech_stack: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Recommended technologies'
            },
            estimated_timeline: { type: Type.STRING, description: 'Estimated delivery duration e.g. 5-7 days' },
            estimated_cost_range: { type: Type.STRING, description: 'Estimated BDT quote e.g. ৳8,500 - ৳18,000' },
            discovery_questions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Discovery questions for the kickoff call'
            },
            quotation_summary: { type: Type.STRING, description: 'A breakdown summary for the client' }
          },
          required: [
            'summary', 
            'recommended_category', 
            'suggested_sitemap', 
            'suggested_features', 
            'tech_stack', 
            'estimated_timeline', 
            'estimated_cost_range', 
            'discovery_questions', 
            'quotation_summary'
          ]
        }
      }
    });

    const jsonText = response.text ? response.text.trim() : '{}';
    const parsed = JSON.parse(jsonText);

    return NextResponse.json({
      ...parsed,
      notice: 'AI-generated draft — requires human review.'
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'AI generation error';
    console.error('Gemini Brief Route Error:', message);
    return NextResponse.json({
      error: 'Failed to generate proposal brief.',
      notice: 'AI-generated draft — requires human review.'
    }, { status: 500 });
  }
}

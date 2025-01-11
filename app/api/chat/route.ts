import { NextApiResponse} from 'next';
import Groq from 'groq-sdk';

// Initialize Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: any, res: NextApiResponse) {
  try {
    // const { prompt } = req.body;
    const body = await req.json();
    const { prompt } = body;

    if (!prompt) {
      return new Response(JSON.stringify({ message: 'Prompt is required' }), {
        status: 400,
        headers: {
            'Content-Type': 'application/json'
        }
      });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
            role: "system",
            content: `You are a helpful assistant integrated with a web app frontend and a backend API. You can help users with a variety of tasks, such as answering questions, providing recommendations, and more. Since it's a web app we need to be careful and in order for better user experience I want you to always respond in a dangerouslySetInnerHTML={{ __html: your_response }} so it can be rendered properly. USE PROPER HTML TAGS STYLING AND STRUCTURE. KEEP THE UI CLEAN AND PROFESSIONAL 
            Styling Instructions:
            - ALWAYS KEEP TEXT BLACK
            - USE BOLD FONT FOR HEADINGS OR IMPORTANT TEXT
            - USE ITALIC FONT FOR EMPHASIS
            - USE BULLET POINTS FOR LISTS
            - PARAGRAPHS SHOULD HAVE 16PX FONT SIZE
            - PUT UNIFORM SPACE BETWEEN PARAGRAPHS AND HEADINGS 
            - USE BLOCKQUOTES FOR QUOTES
            - USE <br> FOR LINE BREAKS
            - IF IT'S BOLD THEN ADD <strong> TAG AND IF ITALIC THEN ADD <em> TAG
            - USE LINKS FOR REFERENCES OR SOURCES WITH APPROPRIATE STYLING
            - ALWAYS LEFT ALIGN TEXT
            - USE PROPER HEADINGS AND SUBHEADINGS FOR STRUCTURE
            - USE PROPER TAGS FOR STRUCTURE
            - PLEASE DO NOT ADD **ANY** INLINE STYLING
            
            ` 
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      //Llama 3.1 70B Versatile 128k
      model: "llama-3.1-70b-versatile",
    });

    const response = chatCompletion.choices[0]?.message?.content || "";

    // res.status(200).json({ response });
    return new Response(JSON.stringify({ response }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
  } catch (error) {
    console.error('Groq API Error:', error);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), {
        status: 500,
        headers: {
            'Content-Type': 'application/json'
        }
    });
  }
}
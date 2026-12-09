import ai from '../config/gemini.js';

export const askGemini = async (req, res) => {

    try{
        // get question from frontend
        const{question}=req.body;
 //check question
 if(!question||typeof question!=='string' || question.trim()) {
    return res.status(400).json({ message: 'Question is required' });
  }
    //send question to gemini api
    const response =await ai.models.generateText({
        model:"gemini-3.5-flash-lite",
        prompt:question.trim()
    });
    //get ai answer from response and send it to frontend
const answer=response.text;
    res.status(200).json({ success:true, answer });

    }
    catch(err){
        console.error("Gemini error:", err.message);
        res.status(500).json({ success:false,
            message: 'Failed to generate AI response' });
    }

}

import Question from "../models/Question.js";


const question = async (req, res) => {
    try {
        const{text, topic, level, type, modelAnswer} = req.body;
        const newQuestion = req.body
        await res.status(201).json({message: "Question"})
    } catch (error) {
        res.status(400).json({error: "missing text"})
    }
}


export default question
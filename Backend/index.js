import express from "express";

import cors from "cors"
const app = express();
const PORT = 8000;


app.use(cors({
    origin:"http://localhost:5173"
}))

app.use(express.json())

app.post('/', (req, res) => {
    const data = req.body
    const ans = data.expression
    try {
        let result = eval(ans)
        if (result === undefined || result === null) {
            return res.send("Invalid Expression")
        }
        res.send(String(result))
    } catch (e) {
        res.send("Invalid Expression")
    }
    
})

app.listen(PORT , () => {
    console.log(`Server is listening on PORT: ${PORT}`);
    
})
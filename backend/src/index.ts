import express from 'express'
import type { Request, Response, Express } from 'express'

const app: Express = express();
const port = 3333;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world");
})

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "Funcionou" })
})

app.listen(port, () => {
  console.log("Server rodando na porta: " + port)
})
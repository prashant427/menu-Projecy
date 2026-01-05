import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config() 

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))


app.get('/', (req, res) => {
	res.json({ status: 'ok', message: 'Express server running' })
})

// Example menu route
app.get('/ice_coffee', (req, res) => {
	const coffee = [
		{ id: 1, name: 'oreo', small: 8.5, medium: 10.5,Image:'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
		{ id: 2, name: 'mocha', small: 9.5, medium: 11.5, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
		{ id: 3, name: 'french vanilla', small: 9.0, medium: 12.0, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
		{ id: 4, name: 'spanish', small: 9.0, medium: 12.0, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
		{ id: 5, name: 'caramal macchiato', small: 9.0, medium: 12.0, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' }
	]
	res.json(coffee)
})
app.get("/non_coffee",(req,res)=>{
    const noncoffee=[
        { id: 1, name: 'lemonade', small: 5.5, medium: 7.5,  Image:'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 2, name: 'iced tea', small: 6.5, medium: 8.5,  Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 3, name: 'fruit punch', small: 6.0, medium: 9.0,  Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 4, name: 'smoothies', small: 7.0, medium: 10.0,  Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' }
    ]
    res.json(noncoffee)
})

app.get("/fruty_soda",(req,res)=>{
    const frutysoda=[
        { id: 1, name: 'orange soda', small: 5.0, medium: 7.0, sodaSmall:6, sodaMedium:8, Image:'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 2, name: 'grape soda', small: 5.5, medium: 7.5, sodaSmall:6, sodaMedium:8, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 3, name: 'strawberry soda', small: 6.0, medium: 8.0, sodaSmall:6, sodaMedium:8, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' },
        { id: 4, name: 'fruit punch soda', small: 6.5, medium: 9.0, sodaSmall:6, sodaMedium:8, Image: 'https://www.pngall.com/wp-content/uploads/5/Iced-Coffee-PNG-High-Quality-Image.png' }
    ]
    res.json(frutysoda)
})

app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`)
})


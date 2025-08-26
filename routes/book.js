const express = require('express')
const router = express.Router()

const bookModel = require('../models/book.model')


router.get('/',function (req,res) {
    res.send("welcome book router")
})

router.post("/create", async function (req, res) {
  try {
    const data = req.body;

    const book = await bookModel.create({ ...data, status: "process" });

    res.status(201).json({
      message: "Book created successfully.",
      response: book
    });

    setTimeout(async () => {
      try {
        await bookModel.findByIdAndUpdate(book._id, { status: "published" }, { new: true });
        console.log(`Book ${book._id} status changed to published`);
      } catch (err) {
        console.error(`Failed to update status for book ${book._id}:`, err);
      }
    }, 5000);

  } catch (error) {
    res.status(400).json({
      message: "Failed to create book",
      errorMsg: error.message,
      error
    });
  }
});


router.get('/view', async function (req,res) {
    try {
    
        const result = await bookModel.find({})
        
        res.status(200).json({
            message: "Books retrieved successfully",
            result
        })
        
        } catch (error) {
            res.status(500).json({
                message: "Error fetch book",
                erMsg: error.message
            })
        }
})
router.get('/view/:id', async function (req,res) {
    try {
    
const id = req.params.id
        const result = await bookModel.findById(id).populate('userId' , 'authorName email')
        
        res.status(200).json({
            message: "Books retrieved successfully",
            result
        })
        
        } catch (error) {
            res.status(500).json({
                message: "Error fetch book",
                erMsg: error.message
            })
        }
})
router.get('/viewbyUser/:id', async function (req,res) {
    try {
    
const id = req.params.id
        const result = await bookModel.find({userId : id}).populate('userId' , 'authorName email')
        
        res.status(200).json({
            message: "Books retrieved successfully",
            result
        })
        
        } catch (error) {
            res.status(500).json({
                message: "Error fetch book",
                erMsg: error.message
            })
        }
})
router.put('/update/:id', async function (req,res) {
    try {
    
const id = req.params.id
const data = req.body
        const result = await bookModel.findByIdAndUpdate(id,data)

        const newData = await bookModel.findById(id)
        
        res.status(200).json({
            message: "Books updated successfully",
            newData
        })
        
        } catch (error) {
            res.status(500).json({
                message: "Error creating Product",
                erMsg: error.message
            })
        }
})
router.delete('/delete/:id', async function (req,res) {
    try {
    
const id = req.params.id
        const result = await bookModel.findByIdAndDelete(id)
        
        res.status(200).json({
            message: "Products deleted successfully",
            result
        })

        
        } catch (error) {
            res.status(500).json({
                message: "Error creating Product",
                erMsg: error.message
            })
        }
})

const openAi = require('openai')
const openaiSDK = new openAi ({ baseURL: 'https://openrouter.ai/api/v1', apiKey: process.env.OPENROUTER_API_KEY, })

router.post('/analyze', async function (req, res) {
  const { content } = req.body;

  try {
    const completion = await openaiSDK.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [
        {
          role: 'user',
          content: `
Please generate two things based on the content below:

1. A concise, engaging book description under 150 words.
2. A list of relevant keywords for this book (comma-separated).

Book Content:
${content}
          `.trim(),
        },
      ],
    });

   
    const text = completion.choices[0].message.content;


    const descriptionMatch = text.match(/Description:\s*(.+?)\s*Keywords:/s);
    const keywordsMatch = text.match(/Keywords:\s*(.+)/s);

    const description = descriptionMatch ? descriptionMatch[1].trim() : text;
    const keywords = keywordsMatch ? keywordsMatch[1].trim() : "";

    res.status(200).json({
      message: "Analysis generated successfully",
      description,
      keywords
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router

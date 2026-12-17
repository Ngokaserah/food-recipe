const express =require('express');
const app = express()
const port = 8000;
const path = require('path');

app.use('/static', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public','index.html'))
})
app.get('/:mealSub', async (req, res)=>{

    const recipe =req.params.mealSub;

    //console.log(recipe)

    try { 
        const response = await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=${recipe}`);

        if (!response.ok) {
            return res.status(404).json({message:"Meal not found!"});
        }
        const data = await response.json();

        const meal = data.meals[0];

        const ingredients = [];

        for (let i = 1; i <= 20; i++) {

            const ingredient = meal[`strIngredient${i}`];

            if (ingredient && ingredient.trim() !== "") {
                
                ingredients.push({ingredient: ingredient.trim()});

            }
            
        }

        res.json({
            image: meal.strMealThumb,
            category: meal.strCategory,
            country: meal.strCountry,
            instruction: meal.strInstructions,
            ingredient: ingredients
        })
       // console.log(ingredients);

    
    } catch (err) {
        console.error(err.message || "Server error, try again!");
    }
});




app.listen(port, ()=>{
    console.log(`server running on port ${port}`)
})
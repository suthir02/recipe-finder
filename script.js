const API = "https://www.themealdb.com/api/json/v1/1/";

const recipeContainer = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");

const popup = document.getElementById("recipePopup");
const closePopup = document.getElementById("closePopup");

const recipeImage = document.getElementById("recipeImage");
const recipeTitle = document.getElementById("recipeTitle");
const ingredientsList = document.getElementById("ingredientsList");
const instructions = document.getElementById("instructions");

const loader = document.getElementById("loader");

function showLoader(){
    loader.style.display="flex";
}

function hideLoader(){
    loader.style.display="none";
}

async function searchRecipes(query){

    showLoader();

    const res = await fetch(API+"search.php?s="+query);

    const data = await res.json();

    hideLoader();

    recipeContainer.innerHTML="";

    if(data.meals==null){
        recipeContainer.innerHTML="<h2>No Recipes Found</h2>";
        return;
    }

    data.meals.forEach(recipe=>{

        recipeContainer.innerHTML+=`
        <div class="recipe-card">

            <img src="${recipe.strMealThumb}">

            <h3>${recipe.strMeal}</h3>

            <button onclick="showRecipe('${recipe.idMeal}')">
                View Recipe
            </button>

        </div>
        `;

    });

}

async function showRecipe(id){

    showLoader();

    const res=await fetch(API+"lookup.php?i="+id);

    const data=await res.json();

    hideLoader();

    const meal=data.meals[0];

    recipeImage.src=meal.strMealThumb;

    recipeTitle.innerText=meal.strMeal;

    instructions.innerText=meal.strInstructions;

    ingredientsList.innerHTML="";

    for(let i=1;i<=20;i++){

        const ingredient=meal["strIngredient"+i];
        const measure=meal["strMeasure"+i];

        if(ingredient && ingredient!=""){

            ingredientsList.innerHTML+=`
            <li>${measure} ${ingredient}</li>
            `;

        }

    }

    popup.style.display="flex";

}

closePopup.onclick=()=>{
    popup.style.display="none";
}

window.onclick=(e)=>{
    if(e.target===popup){
        popup.style.display="none";
    }
}

searchBtn.addEventListener("click",()=>{

    if(searchInput.value.trim()!=""){
        searchRecipes(searchInput.value);
    }

});

searchInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        searchBtn.click();
    }

});

randomBtn.addEventListener("click",async()=>{

    showLoader();

    const res=await fetch(API+"random.php");

    const data=await res.json();

    hideLoader();

    const meal=data.meals[0];

    showRecipe(meal.idMeal);

});

searchRecipes("Chicken");
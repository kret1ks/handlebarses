import data from "./data.json"
import stadion from "./stadion.hbs"


const listRef = document.querySelector(".list")
listRef.innerHTML = stadion({data})
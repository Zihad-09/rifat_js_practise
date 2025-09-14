const allBtn = document.getElementsByClassName("add-btn")
// console.log(allBtn)
let count = 0;
for (const btn of allBtn) {
    btn.addEventListener("click", function (e) {
        count += 1;
        const placeName = e.target.parentNode.childNodes[1].innerText;

        const price = e.target.parentNode.childNodes[3].childNodes[1].innerText

        const selectedContainer = document.getElementById("selected-place-container")

        const li = document.createElement("li");

        const p = document.createElement("p")
        p.innerText = placeName

        const p2 = document.createElement("p")
        p2.innerText = price
        
        console.log(e.target.parentNode.childNodes[7]);
        

        li.appendChild(p)
        li.appendChild(p2)

        const budget = document.getElementById("budget").innerText;
        const convertedBudget = parseInt(budget);
        if(convertedBudget- parseInt(price)<0){
            alert("Please earn more")
            return
        }
        e.target.parentNode.style.backgroundColor = "gray";
        // e.target.parentNode.childNodes[7].setAttribute = "disabled";
        e.target.parentNode.childNodes[7].disabled = true;

        document.getElementById("budget").innerText = convertedBudget - parseInt(price);
        console.log(convertedBudget);
        




        selectedContainer.appendChild(li)


        totalCost("total-cost", parseInt(price))

        // const grandTotal = document.getElementById("grand-total").innerText;
        // console.log(grandTotal);
        // const convertedGrandTotal = parseInt(grandTotal);
        // const sum2 = convertedGrandTotal + parseInt(price);

        // console.log(sum2);



        // // document.getElementById("total-cost").innerText = sum;
        // setInnerText("grand-total", sum2)

        grandTotalCost("other")

        setInnerText("cart-count", count)
    })
}

let totalCost = (id, value) => {
    // value = price
    const totalCost = document.getElementById(id).innerText; //0

    let convertedTotalCost = parseInt(totalCost);
    // console.log(totalCost);
    let sum = convertedTotalCost + parseInt(value);

    setInnerText(id, sum)
}


let grandTotalCost = (category) => {
    console.log(category);
    
    const totalCost = document.getElementById("total-cost").innerText;
    const convertedTotalCost = parseInt(totalCost)

    if(category == "bus"){
        setInnerText("grand-total", convertedTotalCost+100)
    }
    else if(category == "train"){
        setInnerText("grand-total", convertedTotalCost-200)
    }
    else if(category == "flight"){
        setInnerText("grand-total", convertedTotalCost+500)
    }
    else{
        setInnerText("grand-total", convertedTotalCost)
    }
}


let setInnerText = (id, value) => {
    document.getElementById(id).innerText = value;
}


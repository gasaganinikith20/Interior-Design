const array =[
    {img:"https://chiedesign.in/wp-content/uploads/2022/05/Luxury-Interior-Design-Living-Room-1080x675.jpg",text:" Luxury design",Button:"Open for Details"},
    {img:"https://www.wedezinestudio.com/blogs/wp-content/uploads/2024/06/FOYER-1.webp",text:"Luxury Design",Button:"Open for Details"},
    {img:"https://media.designcafe.com/wp-content/uploads/2023/01/31151510/contemporary-interior-design-ideas-for-your-home.jpg",text:"Luxury Design",Button:"Open for Details"},
    {img:"https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/c0kbttkjbzi4t45fufle",text:"Luxury Design",Button:"Open for Details"},
    {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKIc_kss4gmWTk9urJ5yqttq3GnZ1y4ZUKDw&s",text:"Luxury Design",Button:"Open for Details"},
    {img:"https://www.decorilla.com/online-decorating/wp-content/uploads/2025/04/Modern-Interior-Decorating-Style-by-Decorilla-designer-Leanna-S-1024x678.jpg",text:"Luxury Design",Button:"Open for Details"},
    {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF8-nTqmNp1u68ZQlqdZHg5mUo2KU52GQDLg&s",text:"Luxury Design",Button:"Open for Details"}
    
]

let maincontainer = document.querySelector("body")
let container = document.querySelector(".Nikki")
let header=document.createElement("div")
header.className="top"
maincontainer.prepend(header)
let tit=document.createElement("h1")
tit.innerText="Your's Dream Interiors"
header.append(tit)




let divcontainer = document.createElement("div") 
divcontainer.className = "navbartag"
container.before(divcontainer) 
let nav = document.createElement("nav")
let ul = document.createElement("ul")
let li = document.createElement("li")
let li1 = document.createElement("li")
let li2 = document.createElement("li")
let li3 = document.createElement("li")
let a = document.createElement("a")
let a1 = document.createElement("a")
let a2 = document.createElement("a")
let a3 = document.createElement("a")
a.innerText="Home"
a1.innerText="Menu"
a2.innerText="About Us"
a3.innerText="Contact Us"

divcontainer.append(nav)
nav.append(ul,document.createElement("hr"))
ul.append(li,li1,li2,li3)
li.append(a)
li1.append(a1)
li2.append(a2)
li3.append(a3)

 let title = document.createElement("h1")
title.innerText = "Top Interior Designs"
container.before(title) 

let hhh = document.createElement("div")
hhh.className = "contacttt"
let contact = document.createElement("footer")
contact.innerHTML ="<u>Email</u>:- Nikith@dreaminteriors.com "
container.after(contact)
container.after(hhh)
hhh.after(contact)


let mapdata = array.map((i)=>{
    let divcontainer1 = document.createElement("div")
    divcontainer1.className = "div1"
    
    let imagebar = document.createElement("img")
    imagebar.src = i.img

    let textbar = document.createElement("h2")
    textbar.innerText = i.text

    let buttonbar = document.createElement("button")
    buttonbar.innerText = i.Button

    container.append(divcontainer1)
    divcontainer1.append(imagebar,textbar,buttonbar)
    


})
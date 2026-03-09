document.getElementById("bt1").addEventListener("click",function(){
    alert("Good Morning Everyone");

});
document.getElementById("bt2").addEventListener("click",function(){
    alert("Welcome first page in javascrpit");
})

document.getElementById("submit").addEventListener("click",function(){
    const name = document.getElementById("username").value;
    alert("Hello" + name + "!")
})
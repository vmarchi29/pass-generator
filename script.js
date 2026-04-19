
const generate = document.getElementById("generate");
generate.addEventListener("click", () => {
    const simboloebi = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let password = "";
    
    for(let i = 0; i < 10; i++){
        const rnd = Math.floor(Math.random() * simboloebi.length);
        password += simboloebi[rnd];
    }
    
    h1.innerHTML = password;
});
const copy = document.getElementById("copy");

copy.addEventListener("click", () => {
    navigator.clipboard.writeText(h1.innerHTML);
});
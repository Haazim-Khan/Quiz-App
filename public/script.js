const result = document.getElementById('result');
const button = document.getElementById('button');
const input = document.getElementById('input');

result.style.display = 'none';

button.addEventListener('click', async (e)=>{
    e.preventDefault();
    result.style.display = 'block';
    const capital = input.value.trim().toLowerCase();
    input.value = '';
    const response = await fetch('/submit', {
        method: 'POST',
        body: JSON.stringify({capital: capital}),
        headers: {
            'content-type': 'application/json'
        }
    });
    const data = await response.json();
    if(data.result === true){
        result.textContent = "Correct";
        result.classList.add('correct');
        button.disabled = true;
        setTimeout(()=>{window.location.reload()}, 800);
    } 
    else if(data.result === false){
        result.textContent = "Wrong";
        result.classList.add('wrong');
        setTimeout(()=>{result.style.display = 'none';}, 800);
    }
    else{
        result.textContent = "Please fill the required field!";
        result.classList.add('wrong');
        setTimeout(()=>{result.style.display = 'none';}, 1000);
    } 
}); 
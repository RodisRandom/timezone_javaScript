//i miss someone...

const searchCountry = document.querySelector(`.searchCountry`);
const submitButton = document.querySelector(`.submitButton`);
const cardCountdown = document.querySelector(`.cardCountdown`);
const urlKey = `jjTuiVNgGb89O4SkH2xOV1JibK4npBB5nHoF155z`;

document.addEventListener(`submit`, async event => {

    event.preventDefault();

    const city = searchCountry.value;

    if(city){

        try{
            const response = await fetch(`https://api.api-ninjas.com/v1/timezone?timezone=${encodeURIComponent(city)}`,

            {
                headers: { "X-Api-Key": urlKey }
            }
        );

            if(!response.ok){
                throw new Error(`requested failed`);
            }

            const base1 = await response.json();
            console.log(base1);
            const base2 = await getTimezoneInfo(base1);
            displayTimezoneInfo(base2);
        }

        catch(error){
            errorTimezone(`Could not fetch data`);
        }

    }
    
    else{
        errorTimezone(`Please enter a city`);
    }
});

function getTimezoneInfo(cityData){
    if(!cityData || typeof cityData !== "object"){
        throw new Error("INVALID TIMEZONE")
    }

    return {
        timezone: cityData.timezone ?? "UNKNOWN TIMEZONE",
        data: cityData.data ?? cityData.local_time ?? "UNKNOWN TIME",
    }
}

function displayTimezoneInfo(data){
    
    cardCountdown.textContent = ``;
    cardCountdown.style.display = `flex`;

    
        const timezoneData = document.createElement(`p`);
    timezoneData.textContent = data.data;
    timezoneData.classList.add(`clockCountdown`)
    cardCountdown.appendChild(timezoneData);
    
    const timezoneData2 = document.createElement(`p`);
    timezoneData2.textContent = data.timezone;
    timezoneData2.classList.add(`clockCity`)
    cardCountdown.appendChild(timezoneData2);

}

function errorTimezone(error){

    const cityError = document.createElement(`p`);
    cityError.textContent = error;
    cityError.classList.add(`errorCase`)

    cardCountdown.textContent = ``;
    cardCountdown.style.display = `flex`;
    cardCountdown.appendChild(cityError);
}

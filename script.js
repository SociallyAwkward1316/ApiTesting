
const searchCountryBtn = document.getElementById("searchCountryBtn")
const countryInput = document.getElementById("countryInput")
const countryNameDisplay = document.getElementById("countryNameDisplay")
const countryCapitalDisplay = document.getElementById("countryCapitalDisplay")
const countryRegionDisplay = document.getElementById("countryRegionDisplay")
const countryPopulationDisplay = document.getElementById("countryPopulationDisplay")
const countryStatusMessage = document.getElementById("countryStatusMessage")


searchCountryBtn.addEventListener("click", async () => {
    const country = countryInput.value.trim()
    if (country === "") {
        countryStatusMessage.textContent = "Please type a country name."
        return
    }

    const url = "https://restcountries.com/v3.1/name/" + encodeURIComponent(countryInput.value) + "?fields=name,capital,region,population";

    countryStatusMessage.textContent = "Loading..."
    countryInput.value = ""
    async function fetchFromUrl() {
        try {
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`Something happened ${response.status}`)
            }

            const data = await response.json()
            return data[0]



        } 
        catch(error) {
            console.log(`Could not load country info. Please check the name and try again => ${error.message}`)
            
        }
    }

    const data = await fetchFromUrl()   

    if (data !== undefined) {
        countryStatusMessage.textContent = "Country information loaded successfully."

        const name = data.name.common
        const capital = data.capital[0]
        const region = data.region
        const population = data.population

        countryNameDisplay.textContent = `Country: ${name}`
        countryCapitalDisplay.textContent = `Capital: ${capital}`
        countryRegionDisplay.textContent = `Region: ${region}`
        countryPopulationDisplay.textContent = `Population: ${population}`

    } else {
        countryStatusMessage.textContent = "Could not load country info. Please check the name and try again."
        countryNameDisplay.textContent = `Country: Undefined`
        countryCapitalDisplay.textContent = `Capital: Undefined`
        countryRegionDisplay.textContent = `Region: Undefined`
        countryPopulationDisplay.textContent = `Population: Undefined`
    }


})
'use strict'
const sidebar = document.querySelector('#sidebar')
const sidebarToggle = document.querySelector('#sidebar-toggle')


function showSidebar() {
  sidebar.style.transform = 'translateX(0)';
}


function hideSidebar() {
  sidebar.style.transform = 'translateX(-100%)';
}


sidebarToggle.addEventListener('click', function (e) {
  e.preventDefault();
  e.stopPropagation(); 

  const computedStyle = window.getComputedStyle(sidebar);
  const transformMatrix = computedStyle.transform;

  if (transformMatrix === 'none' || transformMatrix.includes('-')) {
    showSidebar();
  } else {
    hideSidebar();
  }
});


document.addEventListener('click', function (e) {
  
  if (window.innerWidth < 768) {

    if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
      hideSidebar();
    }
  }
});



//------------------------
const todayImg = document.querySelector('#apod-image')
const restTodayImg = document.querySelector('#today-apod-btn')
async function getImg() {
  try {
    const req = await fetch('https://api.nasa.gov/planetary/apod?api_key=IuOJZDOiwGkDBMBc420yubLvTPthCaSM3q6jfw1W')
    const data = await req.json()
    const src = data.url
    todayImg.setAttribute('src', src)
    const fullRes = document.querySelector('#fullRes')

    fullRes.addEventListener('click', function (e) {

      fullRes.setAttribute('target', '_blank')
    })

  }
  catch {
    console.log('today image error');

  }
}
getImg()
restTodayImg.addEventListener('click', function () { getImg() })

const dateInput = document.querySelector('#apod-date-input')
const loadBtn = document.querySelector('#load-date-btn')
const todayDate = document.querySelector('#apod-date')
const todayTitle = document.querySelector('#apod-title')
const todayExplanation = document.querySelector('#apod-explanation')
async function getDate() {
  try {
    const today = dateInput.value
    dateInput.setAttribute('value', today)
    dateInput.nextElementSibling.innerHTML = today
    const req = await fetch(`https://api.nasa.gov/planetary/apod?api_key=IuOJZDOiwGkDBMBc420yubLvTPthCaSM3q6jfw1W&date=${today}`)
    const data = await req.json()
    todayDate.innerHTML = ` Astronomy Picture of the Day -${today}`
    todayTitle.innerHTML = data.title
    todayExplanation.innerHTML = data.explanation
    const src = data.url
    todayImg.setAttribute('src', src)
    console.log(data);


  }
  catch {
    console.log('today date error');
  }
}
dateInput.addEventListener('change', getDate)
loadBtn.addEventListener('click', function (e) {
  e.preventDefault();
  getDate();
})

//* *******fullRes ********/



//--------------------------------------------------------------------------



const todaySection = document.querySelector('#today-in-space')
const launches = document.querySelector('#launches')
const planets = document.querySelector('#planets')


const todayInSpaceBtn = document.querySelector('#todayInSpaceBtn')
const launchesBtn = document.querySelector('#launchesBtn')
const planetsBtn = document.querySelector('#planetsBtn')


const activeClass = 'nav-link flex items-center space-x-3 px-3 py-2.5 bg-blue-500/10 text-blue-400 rounded-lg font-medium transition-colors'
const inactiveClass = 'nav-link flex items-center space-x-3 px-3 py-2.5 text-slate-300 hover:bg-slate-800 rounded-lg font-medium transition-colors'

function switchTab(activeSection, activeBtn) {
  
  todaySection.classList.add('hidden')
  launches.classList.add('hidden')
  if (planets) planets.classList.add('hidden')

  
  activeSection.classList.remove('hidden')

  todayInSpaceBtn.setAttribute('class', inactiveClass)
  launchesBtn.setAttribute('class', inactiveClass)
  if (planetsBtn) planetsBtn.setAttribute('class', inactiveClass)


  activeBtn.setAttribute('class', activeClass)
}


todayInSpaceBtn.addEventListener('click', function (e) {
  e.preventDefault();
  e.stopPropagation();
  switchTab(todaySection, todayInSpaceBtn)
})

launchesBtn.addEventListener('click', function (e) {
  e.preventDefault();
  e.stopPropagation();
  switchTab(launches, launchesBtn)
})

if (planetsBtn && planets) {
  planetsBtn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    switchTab(planets, planetsBtn)
  })
}


//----------------------



const futureLaunch = document.querySelector('#futureLaunch')
const launchesGrid = document.querySelector('#launches-grid')
console.log(launchesGrid);

async function getFuture() {
  let cartona = '' 
  try {
    const req = await fetch('https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10')
    const data = await req.json()
    const src = data.results

    for (let i = 0; i < src.length; i++) {
     
      const imageUrl = src[i].image?.url || 'https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png';

      cartona += ` <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden"
              >
                <!-- التعديل هنا: وضع الرابط داخل وسم img لكي تظهر الصورة للمستخدم -->
                <img src="${imageUrl}" alt="${src[i].name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                   ${src[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    SpaceX
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">Mar 15, 2024</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">23:00 UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">Falcon 9</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">KSC, LC-39A</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`
    }

    launchesGrid.innerHTML = cartona
    console.log(src);

  } catch (error) {
    console.log('future image error', error); 
  }
}
getFuture()


//************** */



const planetsGrid = Array.from(document.querySelectorAll('#planets-grid .planet-card'));
const planetDetailName = document.querySelector('#planet-detail-name')
const planetDetailImage = document.querySelector('#planet-detail-image')
const planetDetailDesc = document.querySelector('#planet-detail-description')
const planetDetailDistance = document.querySelector('#planet-distance')
const planetDetailRadius = document.querySelector('#planet-radius')


async function getPlants() {
  try {
    const req = await fetch('https://solar-system-opendata-proxy.vercel.app/api/planets')
    const data = await req.json()
    const src = data.bodies


    return src



  }
  catch {
    console.log('plant image error');

  }
}
getPlants().then(function planetData(planets) {



  for (let i = 0; i < planetsGrid.length; i++) {

    planetsGrid[i].addEventListener('click', function (e) {
      let current = this
      let imageSrc = current.firstElementChild.firstElementChild.src

      planetDetailImage.setAttribute('src', imageSrc)

      
      let clickedPlanetId = current.getAttribute('data-planet-id')
      let matchedPlanet = planets.find(p => p.englishName.toLowerCase() === clickedPlanetId)


      if (matchedPlanet) {


        let desta = (matchedPlanet.semimajorAxis / 1000000).toFixed(1) + 'M km'
        console.log(desta);

        planetDetailName.innerHTML = matchedPlanet.englishName
        planetDetailDesc.innerHTML = matchedPlanet.description


      }

    })


  }

})




const todayInSpace = document.getElementById('today-in-space');
const apodDate = document.getElementById('apod-date');
const apodImageContainer = document.getElementById('apod-image-container');
const apodLoading = document.getElementById('apod-loading');
const apodImage = document.getElementById('apod-image');
const apodTitle = document.getElementById('apod-title');
const apodDateDetail = document.getElementById('apod-date-detail');
const apodExplanation = document.getElementById('apod-explanation');
const apodCopyright = document.getElementById('apod-copyright');
const apodDateInfo = document.getElementById('apod-date-info');
const apodMediaType = document.getElementById('apod-media-type');
const apodDateInput = document.getElementById('apod-date-input');
const apodDateSpan = document.querySelector('.date-input-wrapper span');
const todayApodBtn = document.getElementById('today-apod-btn');
const loadDateBtn = document.getElementById('load-date-btn');
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');

if (sidebarToggle) { // هنا علشان بوتتون الموبايل لم يضغط يتفتح السايدبار
    sidebarToggle.addEventListener('click', function (e) {
        e.stopPropagation()
        sidebar.classList.add('sidebar-open');
    })
}
if (sidebar) { // علشان لو ضغط جوة السايدبار متتقفلش
    sidebar.addEventListener('click', function (e) {
        e.stopPropagation();
    })
}
document.addEventListener('click', function () { // لو ضغط بره السايدبار تتقفل

    if (sidebar.classList.contains('sidebar-open')) {
        sidebar.classList.remove('sidebar-open')
    }
})

// إعداد الحد الأقصى والأدنى للتاريخ
const todayStr = new Date().toISOString().split('T')[0]; // مثود بتجيب تاريخ النهاردة وتقسم الحروف من الارقام
if (apodDateInput) {
    apodDateInput.setAttribute('max', todayStr);
    apodDateInput.setAttribute('min', '1995-06-16');
}

const launchesSection = document.querySelector('nav a[data-section="launches"]');
const todayinSpaceAncor = document.querySelector('nav a[data-section="today-in-space"]');
const planetsAncor = document.querySelector('nav a[data-section="planets"]');
const planetsSection = document.getElementById('planets');

const launches = document.getElementById('launches');
let navLinks = document.querySelectorAll('nav a');

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// --- 1. APOD SECTION ---

async function fetchApodData(date = '') { // لو دخل تاريخ يظهرلوا لو لا اجيبلوا صورة النهاردة
    // const datTodat = new Date (data.date);
    try {
        const url = date
            ? `https://api.nasa.gov/planetary/apod?api_key=MORsnseUJkaBe8nrtRC3delS1n3LJZOobiQ0gKZ0&date=${date}`
            : `https://api.nasa.gov/planetary/apod?api_key=MORsnseUJkaBe8nrtRC3delS1n3LJZOobiQ0gKZ0`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }
        const data = await response.json();
        renderFirstUI(data);

        return data;

    } catch (error) {
        console.error('An error occurred in APOD:', error);
    }
}

function renderFirstUI(data) { // ده لعرض اول سيكشن بتاع الصورة
    if (!data) return;

    const obj = new Date(data.date);
    const monthIndex = obj.getMonth();
    const monthName = months[monthIndex];
    const formattedDate = `${monthName} ${obj.getDate()}, ${obj.getFullYear()}`;
    const viewAnchor = document.getElementById('viewFullResolutionAncor');

    if (apodDate) apodDate.textContent = `Astronomy Picture of the Day - ${formattedDate}`;
    // if (apodImage) apodImage.src = data.url;
    if (apodTitle) apodTitle.textContent = data.title;
    // if (apodDateDetail) apodDateDetail.textContent = formattedDate;

    if (apodDateDetail) apodDateDetail.innerHTML =
        ` <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true"
                      focusable="false" data-prefix="far" data-icon="calendar" role="img"
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z">
                      </path>
                    </svg></i>${formattedDate}`

    if (apodExplanation) apodExplanation.textContent = data.explanation;
    if (apodCopyright) apodCopyright.innerHTML =
        `
<i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-copyright" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="copyright" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM199.4 312.6c31.2 31.2 81.9 31.2 113.1 0c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9c-50 50-131 50-181 0s-50-131 0-181s131-50 181 0c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0c-31.2-31.2-81.9-31.2-113.1 0s-31.2 81.9 0 113.1z"></path></svg></i>Copyright:  ${data.copyright || 'NASA / JPL'}`;
    if (apodMediaType) apodMediaType.textContent = data.media_type;
    if (apodDateInfo) apodDateInfo.textContent = formattedDate;
    if (apodDateSpan) { // هنا انا عايز اول 3 حروف بس من الشهر
        apodDateSpan.textContent = `${monthName.substring(0, 3)} ${obj.getDate()}, ${obj.getFullYear()}`;
    }
    if (apodDateInput && data.date) {
        apodDateInput.value = data.date;
    }
    if (viewAnchor) viewAnchor.href = data.url;

    loadApodMedia(data)
    // if (apodImage && data.url) {
    //     // إخفاء الصورة السابقة وإظهار الـ Spinner
    //     if (apodLoading) apodLoading.classList.remove('hidden');
    //     apodImage.classList.add('opacity-0');

    //     // أول ما الصورة تخلص تحميل من ناسا يقفل الـ Spinner ويظهر الصورة
    //     apodImage.onload = function () {
    //         if (apodLoading) apodLoading.classList.add('hidden');
    //         apodImage.classList.remove('opacity-0');
    //     };

    //     apodImage.src = data.url;
    // }
}
function loadApodMedia(data) {
    const apodImage = document.getElementById('apod-image');
    const apodVideo = document.getElementById('apod-video');
    const apodLoading = document.getElementById('apod-loading');

    if (apodLoading) apodLoading.classList.remove('hidden');

    if (data.media_type === 'video') {
        // اخفي الصورة، اظهر الفيديو
        if (apodImage) {
            apodImage.classList.add('hidden');
            apodImage.src = '';
        }
        if (apodVideo) {
            apodVideo.classList.remove('hidden');
            apodVideo.onload = function () {
                if (apodLoading) apodLoading.classList.add('hidden');
            };
            apodVideo.src = data.url;
        }
    } else {
        // اخفي الفيديو، اظهر الصورة
        if (apodVideo) {
            apodVideo.classList.add('hidden');
            apodVideo.src = '';
        }
        if (apodImage) {
            apodImage.classList.remove('hidden');
            apodImage.classList.add('opacity-0');

            apodImage.onload = function () {
                if (apodLoading) apodLoading.classList.add('hidden');
                apodImage.classList.remove('opacity-0');
            };
            apodImage.onerror = function () {
                if (apodLoading) apodLoading.classList.add('hidden');
                apodImage.classList.remove('opacity-0');
                apodImage.src = 'images/apod-placeholder.png';
            };

            apodImage.src = data.url;
        }
    }
}
// Events الخاصة بـ APOD
if (apodDateInput) { // ده هنا علشان البوتتون بتاع التاريخ
    apodDateInput.addEventListener('change', function () { // في حالة تغيير التاريخ اجيب الفاليو
        const valueInput = apodDateInput.value;

        if (!valueInput) return;
        //ا نا محتاج اعرف الشهر كام ك استرينج مش رقم عملت ارراي بالسنة والشهر واليوم
        const [year, month, day] = valueInput.split('-');   // فصلت بينهم
        const monthName = months[parseInt(month) - 1];
        // ديه بتحول النص الاسترينج الي رقم وكده كده انا عمامل ااراي ونقصت منها واحد علشان اول شهر بادأ 0 مش 1

        if (apodDateSpan) {
            apodDateSpan.textContent = `${monthName.substring(0, 3)} ${parseInt(day)}, ${year}`;
        }
    });
}

if (loadDateBtn) {
    loadDateBtn.addEventListener('click', function () {
        // هنا علشان لو ضغط علي بوتتون ال load يجيبله التاريخ اللي اختاره
        const selectedDate = apodDateInput ? apodDateInput.value : '';
        fetchApodData(selectedDate); // وبعته لل api علشان يعرضها
    });
}

if (todayApodBtn) {
    todayApodBtn.addEventListener('click', function () {
        // لو ضغط علي  today كده كده هيبجيبله تاريخ اليوم علشان لانها بتاخد تاريخ لو لا بتجيب تلقائي تاريخ اليو
        fetchApodData('');
    });
}

// --- 2. NAVIGATION SECTION ---

if (launchesSection) { // لو ضغط علي اللينك بتاع السايدبار يفتح السيشكن بتاعه
    launchesSection.addEventListener('click', function () {
        if (todayInSpace) todayInSpace.classList.add('hidden');
        if (planetsSection) planetsSection.classList.add('hidden');
        if (launches) launches.classList.remove('hidden');
    });
}

if (todayinSpaceAncor) {// لو ضغط علي اللينك بتاع السايدبار يفتح السيشكن بتاعه
    todayinSpaceAncor.addEventListener('click', function () {
        if (launches) launches.classList.add('hidden');
        if (planetsSection) planetsSection.classList.add('hidden');
        if (todayInSpace) todayInSpace.classList.remove('hidden');
    });
}
if (planetsAncor) { // لو ضغط علي اللينك بتاع السايدبار يفتح السيشكن بتاعه
    planetsAncor.addEventListener('click', function () {
        if (launches) launches.classList.add('hidden');
        if (todayInSpace) todayInSpace.classList.add('hidden');
        if (planetsSection) planetsSection.classList.remove('hidden');

    })
}
navLinks.forEach(link => { // لينكات السايدبار لو ضغط يبقي اكتيف 
    link.addEventListener('click', function () {
        navLinks.forEach(a => {
            a.classList.remove('bg-blue-500/10', 'text-blue-400');
            a.classList.add('text-slate-300', 'hover:bg-slate-800');
        });
        this.classList.add('bg-blue-500/10', 'text-blue-400');
        this.classList.remove('text-slate-300', 'hover:bg-slate-800');
        // const sidebarMobile = document.querySelector('.sidebar-mobile');
        if (sidebar) { // ولو ضغط في الموبايل يقفل السايدبار ويروح للسيكشن
            if (sidebar.classList.contains('sidebar-open')) {
                sidebar.classList.remove('sidebar-open')
            }
        }
    });

});

// --- 3. LAUNCHES SECTION ---

async function fetchLaunches() { // تاني api للسيكشن التاني
    try {
        const response = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }

        const data = await response.json();
        // console.log(data.results);

        if (data.results && data.results.length > 0) { // البيانات جاية في ارراي
            renderSecondUI(data.results[0]);

            const launchesCount = document.getElementById('launches-count');
            const launchesCountMobile = document.getElementById('launches-count-mobile');
            if (launchesCount) launchesCount.textContent = `${data.results.length} Launches`;
            if (launchesCountMobile) launchesCountMobile.textContent = `${data.results.length} Launches`;

            const upcomingNine = data.results.slice(1); // بياخد من العنصر 2 لحد 10
            renderUpcomingCards(upcomingNine); // فانشكن العرض 
        }

        return data;

    } catch (error) {
        console.error('An error occurred in Launches:', error);
    }
}
// fetchLaunches()
function renderSecondUI(data) {
    if (!data) return;

    const featuredTitle = document.getElementById('featured-title');
    const net = document.getElementById('net');
    const starship = document.getElementById('starship');
    const featuredCountdown = document.getElementById('featured-countdown');
    const featuredDate = document.getElementById('featured-date');
    const featuredTime = document.getElementById('featured-time');
    const featuredLocation = document.getElementById('featured-location');
    const featuredCountry = document.getElementById('featured-country');
    const detailsTBD = document.getElementById('detailsTBD');
    const featuredImageContainer = document.getElementById('featured-image-container');

    // البيانات الأساسية مع حماية الـ Optional Chaining
    if (featuredTitle) featuredTitle.textContent = data.name || 'N/A';
    if (net) net.textContent = data.launch_service_provider?.name || 'N/A';
    if (starship) starship.textContent = data.rocket?.configuration?.name || 'N/A';
    // console.log(data.rocket?.configuration.name);

    if (featuredLocation) featuredLocation.textContent = data.pad?.location?.name || 'Location TBD';
    if (featuredCountry) featuredCountry.textContent = data.pad?.country?.name || '';
    if (detailsTBD) detailsTBD.textContent = data.mission?.description || 'No details available.';

    // حساب الأيام المتبقية بذكاء
    if (featuredCountdown && data.net) {

        const diffInMs = new Date(data.net) - new Date(); // طرحت اليوم الانطلاق من يوم النهاردة
        const daysLeft = Math.ceil(diffInMs / (1000 * 60 * 60 * 24)); // ظبط المعاد
        featuredCountdown.textContent = daysLeft <= 0 ? 'Today' : daysLeft;
    }

    // تنسيق التاريخ والوقت
    if (data.net) {
        const dateObj = new Date(data.net);

        if (featuredDate) {
            featuredDate.textContent = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
                timeZone: 'UTC'
            });
        }

        if (featuredTime) {
            // const rawTime = data.net.split('T')[1]?.substring(0, 5) || '';
            const rawTime = dateObj.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
                timeZone: 'UTC'
            });

            featuredTime.textContent = `${rawTime} UTC`;

        }
    }

    // عرض الصورة الاحتياطية عند حدوث خطأ
    if (featuredImageContainer) {
        const imageUrl = typeof data.image === 'object' ? data.image?.image_url : data.image;
        const fallbackImage = 'images/launch-placeholder.png';

        featuredImageContainer.innerHTML = `
           <img src="${imageUrl || fallbackImage}" 
                alt="${data.name || 'Space Launch'}" 
                class="w-full h-full object-cover"
                onerror="this.onerror=null; this.src='${fallbackImage}';" />
        `;
    }
}

// تشغيل الـ APIs


function renderUpcomingCards(launchesArray) { // عرض الكروت
    const container = document.getElementById('launches-grid');
    if (!container || !launchesArray) return;


    container.innerHTML = ''; // فضي اي حاجة موجودة امسح

    const fallbackImage = 'images/launch-placeholder.png'; // صورة لو مفيش صورة


    launchesArray.forEach(launch => { // لووب علي الارراي الي جاية من ال api
        // هات البيانات الي انا محتاجها
        const title = launch.name || 'N/A';
        const provider = launch.launch_service_provider?.name || 'SpaceX';
        const rocketName = launch.rocket?.configuration?.name || 'Falcon 9';
        const status = launch.status?.name || 'Go';
        const location = launch.pad?.location?.name || launch.pad?.name || 'KSC, LC-39A';
        const imageUrl = typeof launch.image === 'object' ? launch.image?.image_url : launch.image;

        // تنسيق حالة الانطلاق (مثلاً Go vs TBD)
        let rawStatus = launch.status?.name || 'Go';
        let statusDisplay = rawStatus;
        if (rawStatus.toLowerCase().includes('go for launch') || rawStatus.toLowerCase() === 'go') {
            statusDisplay = 'Go';
        } else if (rawStatus.toLowerCase().includes('to be confirmed')) {
            statusDisplay = 'TBC';
        } else if (rawStatus.toLowerCase().includes('to be determined')) {
            statusDisplay = 'TBD';
        }

        // تنسيق التاريخ والوقت بتوقيت UTC
        const isGo = statusDisplay === 'Go';
        const statusClass = isGo ? 'bg-green-500/90' : 'bg-amber-500/90';

        // 4. ضبط الوقت بتنسيق 12 ساعة (02:49 PM UTC)
        let formattedDate = 'TBD';
        let formattedTime = 'TBD';

        if (launch.net) {
            const dateObj = new Date(launch.net);

            // التاريخ
            formattedDate = dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                timeZone: 'UTC'
            });

            // الوقت 12 ساعة AM/PM بتوقيت UTC
            formattedTime = dateObj.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
                timeZone: 'UTC'
            }) + ' UTC'; // هيديك النتيجة بالضبط زي: 02:49 PM UTC
        }

        const cardHTML = `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
                ${imageUrl
                ? `<img src="${imageUrl}" alt="${title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='${fallbackImage}';" />`
                : `<i class="fas fa-space-shuttle text-5xl text-slate-700"></i>`
            }
                <div class="absolute top-3 right-3">
                  <span class="px-3 py-1 ${statusClass} text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                    ${statusDisplay}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    ${title}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${provider}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedTime}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${rocketName}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${location}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                    Details
                  </button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

async function fetchPlanets(planetsArray) { // api السيشكن التالت
    try {
        const response = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`);
        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }

        const data = await response.json();
        const planets = data.bodies || data;
        // هتيجي علي هيئة ارراي

        renderAllPlanetsUI(planets); // دالة العرض

        if (planets.length > 0) {
            displayPlanetDetails(planets[0]); // خلي واحدة في الاول
        }
        const defaultPlanet = planets.find(p => p.englishName === 'Earth') || planets[0]; // خلي الارض هي الافتراضية
        if (defaultPlanet) {
            displayPlanetDetails(defaultPlanet); // اعرض الارض
        }
        renderComparisonTable(planets)
        return data

    } catch (error) {
        console.error("Error fetching planets data:", error);
    }
}
const planetImages = { // صور كل الكواكب اللي عندي ورتبتها
    "Uranus": "images/uranus.png",
    "Neptune": "images/neptune.png",
    "Jupiter": "images/jupiter.png",
    "Mars": "images/mars.png",
    "Mercury": "images/mercury.png",
    "Saturn": "images/saturn.png",
    "Earth": "images/earth.png",
    "Venus": "images/venus.png"
};
function getPlanetImage(planetName) { //فانشكن علشان لما احتاج الصورة
    return planetImages[planetName];
}
function displayPlanetDetails(planet) {
    const radius = planet.meanRadius ? Math.round(planet.meanRadius) : Math.round(planet.semimajorAxis / 1_000_000);
    document.getElementById('planet-radius').textContent = `${radius} km`;

    // 2️⃣ الكثافة (Density) - لتقريبها لرقمين عشريين مثل 5.51 g/cm³
    document.getElementById('planet-density').textContent = planet.density
        ? `${planet.density.toFixed(2)} g/cm³`
        : 'N/A';

    // 3️⃣ فترة الدوران حول الشمس (Orbital Period in Days)
    document.getElementById('planet-orbital-period').textContent = planet.sideralOrbit
        ? `${Number(planet.sideralOrbit).toFixed(2)} days`
        : 'N/A';

    // 4️⃣ زمن دوران الكوكب حول نفسه (Rotation Period in Hours)
    document.getElementById('planet-rotation').textContent = planet.sideralRotation
        ? `${Number(planet.sideralRotation).toFixed(2)} hours`
        : 'N/A';

    // 5️⃣ الجاذبية (Gravity in m/s²)
    document.getElementById('planet-gravity').textContent = planet.gravity
        ? `${planet.gravity.toFixed(2)} m/s²`
        : 'N/A';
    // كل بيانات اي كوكب
    document.getElementById('planet-detail-image').src = getPlanetImage(planet.englishName);
    document.getElementById('planet-detail-name').textContent = planet.englishName;
    document.getElementById('planet-detail-description').textContent = planet.description;
    document.getElementById('planet-distance').textContent = (planet.semimajorAxis / 1_000_000).toFixed(1) + 'M km';
    // document.getElementById('planet-radius').textContent = planet.meanRadius ? `${planet.meanRadius} km` : 'N/A';
    document.getElementById('planet-mass').textContent = `${planet.mass.massValue} x 10^${planet.mass.massExponent} kg`;
    // document.getElementById('planet-density').textContent = planet.density ? `${planet.density} g/cm³` : 'N/A';
    // document.getElementById('planet-orbital-period').textContent = planet.sideralOrbit + " days";
    // document.getElementById('planet-rotation').textContent = planet.sideralRotation + " hours";
    document.getElementById('planet-moons').textContent = planet.moons ? planet.moons.length : 0;
    // document.getElementById('planet-gravity').textContent = planet.gravity + " m/s²";


    document.getElementById('planet-discoverer').textContent = planet.discoveredBy || 'Known since antiquity';
    document.getElementById('planet-discovery-date').textContent = planet.discoveryDate || 'Ancient times';
    document.getElementById('planet-body-type').textContent = planet.bodyType;
    document.getElementById('planet-volume').textContent = planet.vol?.volValue ? `${planet.vol.volValue} x 10^${planet.vol.volExponent} km³` : 'N/A';

    document.getElementById('massSpan').textContent = `Mass: ${planet.mass.massValue} x 10^${planet.mass.massExponent} kg`;
    document.getElementById('gravitySpan').textContent = 'Surface gravity: ' + planet.gravity + " m/s²";
    document.getElementById('densitySpan').textContent = 'Density: ' + planet.density + ' g/cm³';
    document.getElementById('axialTiltSpan').textContent = 'Axial tilt: ' + planet.axialTilt + "°";

    document.getElementById('planet-perihelion').textContent = (planet.perihelion / 1_000_000).toFixed(1) + 'M km';
    document.getElementById('planet-aphelion').textContent = (planet.aphelion / 1_000_000).toFixed(1) + 'M km';
    document.getElementById('planet-eccentricity').textContent = planet.eccentricity;
    document.getElementById('planet-inclination').textContent = planet.inclination || 'N/A';
    document.getElementById('planet-axial-tilt').textContent = planet.axialTilt + "°";
    document.getElementById('planet-temp').textContent = planet.avgTemp + "°C";
    document.getElementById('planet-escape').textContent = planet.escape + " km/s";

}

function renderAllPlanetsUI(planetsArray) { // لما يضغط علي كوكب يجبله بياناته
    const planetsGrid = document.getElementById('planets-grid');
    const buttons = planetsGrid.children;

    Array.from(buttons).forEach(button => { // خليت كل اللينكات تبقي في ارراي
        button.addEventListener('click', function () {
            const planetName = this.getAttribute('data-planet-id');

            const selectedPlanet = planetsArray.find(p => p.englishName.toLowerCase() === planetName.toLowerCase());

            if (selectedPlanet) {
                Array.from(buttons).forEach(btn => btn.classList.remove('border-blue-500', 'bg-blue-500/10'));
                this.classList.add('border-blue-500', 'bg-blue-500/10');
                displayPlanetDetails(selectedPlanet);
            }
        });
    });

}
const planetColors = { // الوان الكواكب
    'Uranus': '#06b6d4',
    'Neptune': '#2563eb',
    'Jupiter': '#fb923c',
    'Mars': '#ef4444',
    'Mercury': '#6b7280',
    'Saturn': '#facc15',
    'Earth': '#3b82f6',
    'Venus': '#f97316'
}
function getPlanetColor(planetName) {
    return planetColors[planetName] || "#3b82f6";
}
function renderComparisonTable(planetsArray) {
    const tbody = document.getElementById('planet-comparison-tbody');
    if (!tbody || !planetsArray) return;



    // بنجمع صفوف الجدول كلها في متغير واحد
    const rowsHTML = planetsArray.map(planet => {
        // 1. حساب المسافة بالـ AU
        const auDistance = planet.semimajorAxis ? (planet.semimajorAxis / 149597870.7).toFixed(2) : 'N/A';
        const distancePL = document.getElementById(`distance ${planet.englishName}`);
        if (distancePL) {
            const distanceInAU = planet.semimajorAxis
                ? (planet.semimajorAxis / 149597870.7).toFixed(2)
                : 'N/A';

            distancePL.textContent = `${distanceInAU} AU`;
        }

        // 2. حساب القطر (Diameter = Mean Radius * 2)
        // const diameter = planet.meanRadius ? (planet.meanRadius * 2).toLocaleString() : 'N/A';
        const diameter = planet.meanRadius
            ? Math.round(planet.meanRadius * 2).toLocaleString('en-US')
            : 'N/A';

        // 3. حساب الكتلة بالنسبة للأرض (Mass relative to Earth)
        // كتلة الأرض المرجعية تقريباً = 5.972 × 10^24 kg
        let relativeMass = 'N/A';
        if (planet.mass) {
            const planetMassValue = planet.mass.massValue * Math.pow(10, planet.mass.massExponent);
            const earthMassValue = 5.97237 * Math.pow(10, 24);
            relativeMass = (planetMassValue / earthMassValue).toFixed(3);
        }

        // 4. مدة الدوران (سنوات أم أيام)
        let orbitalPeriod = 'N/A';
        if (planet.sideralOrbit) {
            const years = (planet.sideralOrbit / 365.25).toFixed(1);
            orbitalPeriod = years >= 1 ? `${years} years` : `${Math.round(planet.sideralOrbit)} days`;
        }

        let badgeStyle = 'background-color: #3b82f680; color: #60a5fa;';
        if (planet.type === 'Ice Giant') {
            badgeStyle = 'background-color: #06b6d480; color: #67e8f9;';
        } else if (planet.type === 'Gas Giant') {
            badgeStyle = 'background-color: #a855f780; color: #c084fc;';
        } else if (planet.type === 'Terrestrial') {
            badgeStyle = 'background-color: #f9731680; color: #fb923c;';
        }
        // 5. عدد الأقمار ونوع الكوكب
        const moonsCount = planet.moons ? planet.moons.length : 0;
        const type = planet.type || 'Planet';
        const planetColor = getPlanetColor(planet.englishName);

        return `                  <tr class="hover:bg-slate-800/30 transition-colors">
                    <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
                      <div class="flex items-center space-x-2 md:space-x-3">
                        <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color:${planetColor} ">
                        </div>
                        <span class="font-semibold text-sm md:text-base whitespace-nowrap">${planet.englishName}</span>
                      </div>
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                     ${auDistance}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                      ${diameter}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                      ${relativeMass}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                      ${orbitalPeriod}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                      ${moonsCount}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                      <span class="px-2 py-1 rounded text-xs bg-cyan-500/50 text-cyan-200" style="${badgeStyle}">
                      ${planet.type || 'Planet'}
                      </span> 
                    </td>
                  </tr>
        
        `



    }).join('');
    tbody.innerHTML = rowsHTML;
}
fetchPlanets();
fetchApodData();
fetchLaunches();
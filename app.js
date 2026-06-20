
const API_URL =
"https://script.google.com/macros/s/AKfycbw88CRUAOqUJfqRqxfMzd4Un_1qZQd8J_5mrXeMY6GeE2w2lXpTJUNBkM1qH0S0OvOcRQ/exec";
let districtChart = null;
let genderChart = null;
let trainingChart = null;

/* ==========================
   PAGE LOAD
========================== */

window.onload = function(){

    loadFilters();

};

/* ==========================
   SIDEBAR NAVIGATION
========================== */

function showSection(sectionId){

    const sections = [
        "summary",
        "training",
        "governance",
        "service",
        "odf",
        "outcomes",
        "feedback"
    ];

    sections.forEach(function(id){

        const element =
            document.getElementById(id);

        if(element){

            element.style.display =
                "none";

        }

    });

    document.getElementById(
        sectionId
    ).style.display =
        "block";

}

/* ==========================
   RESET FILTERS
========================== */

function resetFilters(){

    document.getElementById(
        "districtFilter"
    ).value = "";

    document.getElementById(
        "genderFilter"
    ).value = "";

    loadDashboard();

}

/* ==========================
   LOAD FILTERS
========================== */

function loadFilters(){

    fetch(API_URL + "?action=filters")

    .then(response => response.json())

   .then(function(data){

    console.log("Filter Data:", data);

        const districtDropdown =
            document.getElementById(
                "districtFilter"
            );

        districtDropdown.innerHTML =
            '<option value="">All Districts</option>';

        data.districts.forEach(function(d){

            const option =
                document.createElement(
                    "option"
                );

            option.value = d;
            option.textContent = d;

            districtDropdown.appendChild(
                option
            );

        });

        const genderDropdown =
            document.getElementById(
                "genderFilter"
            );

        genderDropdown.innerHTML =
            '<option value="">All Gender</option>';

        data.genders.forEach(function(g){

            const option =
                document.createElement(
                    "option"
                );

            option.value = g;
            option.textContent = g;

            genderDropdown.appendChild(
                option
            );

        });

        loadDashboard();

    })

    .catch(function(error){

        console.error(error);

        alert(
            "Unable to load filter options."
        );

    });

}

/* ==========================
   LOAD DASHBOARD
========================== */

function loadDashboard(){

    const district =
        document.getElementById(
            "districtFilter"
        ).value;

    const gender =
        document.getElementById(
            "genderFilter"
        ).value;

    fetch(
        `${API_URL}?district=${encodeURIComponent(district)}&gender=${encodeURIComponent(gender)}`
    )

    .then(response => response.json())
    .then(data => {

    console.log("Dashboard Data:", data);

    updateDashboard(data);

})

    .catch(error => {

        console.error(error);

        alert(
            "Unable to load dashboard."
        );

    });

}

/* PASTE HERE */

function updateDashboard(data){

    document.getElementById("totalRespondents").innerText =
        data.totalRespondents;

    document.getElementById("districtsCovered").innerText =
        data.districtsCovered;

    document.getElementById("gpsCovered").innerText =
        data.gpsCovered;

    document.getElementById("maleRespondents").innerText =
        data.maleRespondents;

    document.getElementById("femaleRespondents").innerText =
        data.femaleRespondents;

    document.getElementById("trainedRespondents").innerText =
        data.trainedRespondents;

    document.getElementById("trainingScore").innerText =
        data.trainingScore + "%";

    document.getElementById("governanceScore").innerText =
        data.governanceScore + "%";

    document.getElementById("serviceDeliveryScore").innerText =
        data.serviceDeliveryScore + "%";

    document.getElementById("outcomeScore").innerText =
        data.outcomeScore + "%";

    setScoreColor(
        "trainingScore",
        data.trainingScore
    );

    setScoreColor(
        "governanceScore",
        data.governanceScore
    );

    setScoreColor(
        "serviceDeliveryScore",
        data.serviceDeliveryScore
    );

    setScoreColor(
        "outcomeScore",
        data.outcomeScore
    );

    drawDistrictChart(data);
    drawGenderChart(data);
    drawTrainingChart(data);
}
/* ==========================
   SCORE COLORS
========================== */

function setScoreColor(id, score){

    const element =
        document.getElementById(id);

    element.classList.remove(
        "score-good",
        "score-average",
        "score-poor"
    );

    if(score >= 80){

        element.classList.add(
            "score-good"
        );

    }else if(score >= 60){

        element.classList.add(
            "score-average"
        );

    }else{

        element.classList.add(
            "score-poor"
        );

    }

}

/* ==========================
   DISTRICT CHART
========================== */

function drawDistrictChart(data){

    const ctx =
        document.getElementById(
            "districtChart"
        );

    if(districtChart){

        districtChart.destroy();

    }

    districtChart =
        new Chart(ctx,{

        type:"bar",

        data:{

            labels:
                data.districtLabels,

            datasets:[{

                label:
                    "Respondents",

                data:
                    data.districtCounts,

                backgroundColor:
                    "#14b8a6",

                borderRadius:10

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{
                    display:false
                }

            },

            scales:{

                x:{

                    ticks:{

                        maxRotation:45,

                        minRotation:45

                    }

                },

                y:{

                    beginAtZero:true

                }

            }

        }

    });

}

/* ==========================
   GENDER CHART
========================== */

function drawGenderChart(data){

    const ctx =
        document.getElementById(
            "genderChart"
        );

    if(genderChart){

        genderChart.destroy();

    }

    genderChart =
        new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:
                data.genderLabels,

            datasets:[{

                data:
                    data.genderCounts,

                backgroundColor:[

                    "#3b82f6",
                    "#ec4899"

                ]

            }]

        },

        options:{

            plugins:{

                legend:{
                    position:"bottom"
                }

            }

        }

    });

}

/* ==========================
   TRAINING COVERAGE CHART
========================== */

function drawTrainingChart(data){

    const ctx =
        document.getElementById(
            "trainingChart"
        );

    if(trainingChart){

        trainingChart.destroy();

    }

    trainingChart =
        new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "Trained",
                "Untrained"
            ],

            datasets:[{

                data:[

                    data.trainedCount,
                    data.untrainedCount

                ],

                backgroundColor:[

                    "#22c55e",
                    "#f59e0b"

                ]

            }]

        },

        options:{

            plugins:{

                legend:{
                    position:"bottom"
                }

            }

        }

    });

}





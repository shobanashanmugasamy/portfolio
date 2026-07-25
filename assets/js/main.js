/*
=====================================================
 Shobana Shanmugasamy Portfolio

 Main JavaScript

 Version 1 Editorial Portfolio

 Reads data from:
 data/articles.js

 Generates:
 - Featured Reporting Cards
 - Published Work Archive

=====================================================
*/



document.addEventListener(
    "DOMContentLoaded",
    function(){



/* ===================================================
   FEATURED STORIES
=================================================== */


const featuredContainer =
document.getElementById("featured-grid");



const featuredArticles =
articles.filter(
    article => article.featured === true
);



function createImage(image,title){


    if(image && image.trim() !== ""){


        return `
        <img
        src="${image}"
        alt="${title}"
        class="article-image">
        `;


    }


    return `

    <div class="feature-image">

        Image coming soon

    </div>

    `;

}




featuredArticles.forEach(article => {


    const card =
    document.createElement("article");


    card.className =
    "feature-card";



    card.innerHTML = `


    <a href="${article.url}" target="_blank">


        ${createImage(
            article.image,
            article.title
        )}


        <div class="feature-content">


            <div class="article-meta">

                <span>
                ${article.publication}
                </span>


                <span>
                ${article.date}
                </span>


            </div>



            <h3 class="feature-title">

            ${article.title}

            </h3>



            <p class="feature-description">

            ${article.description}

            </p>



            <div class="tags">


            ${
                article.tags.map(
                    tag =>
                    `<span class="tag">
                    ${tag}
                    </span>`
                ).join("")
            }


            </div>


        </div>


    </a>


    `;



    featuredContainer.appendChild(card);


});







/* ===================================================
   ARTICLE ARCHIVE
=================================================== */


const articleContainer =
document.getElementById("article-list");



articles.forEach(article => {



const row =
document.createElement("a");



row.className =
"article-row";



row.href =
article.url;



row.target =
"_blank";



row.innerHTML = `


<div class="article-publication">

${article.publication}

</div>



<div class="article-title">

${article.title}

</div>



<div class="article-date">

${article.date}

</div>


`;



articleContainer.appendChild(row);



});





    }

);

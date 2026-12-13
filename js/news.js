
const newsContainer = document.getElementById("newsContainer");

function displayNews() {

    const news = getData("farmNews");

    newsContainer.innerHTML = "";

    if (news.length === 0) {
        newsContainer.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info">
                    No agricultural updates available currently.
                </div>
            </div>`;
        return;
    }

    news.forEach(function(item) {

        const card = document.createElement("div");
        card.className = "col-md-6";

        const content = document.createElement("div");
        content.className = "dashboard-card";

        const category = document.createElement("span");
        category.className = "badge bg-success";
        category.textContent = item.category;

        const title = document.createElement("h5");
        title.className = "mt-3";
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        const date = document.createElement("small");
        date.className = "text-muted";
        date.textContent = "Published on: " + item.date;

        content.appendChild(category);
        content.appendChild(title);
        content.appendChild(description);
        content.appendChild(date);

        card.appendChild(content);
        newsContainer.appendChild(card);
    });
}

displayNews();

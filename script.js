<input type="text" id="searchQuery" placeholder="Search for videos...">
<button id="searchBtn">Search</button>

<div id="resultsGrid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
  <!-- Thumbnails will be injected here -->
</div>

<!-- Video Player Modal (hidden by default) -->
<div id="videoModal" style="display:none;">
  <div id="player"></div>
  <button onclick="closePlayer()">Close</button>
</div>
<input type="text" id="searchQuery" placeholder="Search for videos...">
<button id="searchBtn">Search</button>

<div id="resultsGrid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
  <!-- Thumbnails will be injected here -->
</div>

<!-- Video Player Modal (hidden by default) -->
<div id="videoModal" style="display:none;">
  <div id="player"></div>
  <button onclick="closePlayer()">Close</button>
</div>
document.getElementById('searchBtn').onclick = async () => {
  const query = document.getElementById('searchQuery').value;
  const category = document.getElementById('categoryFilter').value;
  
  // Base URL with required 'type=video' for category filtering
  let url = `https://www.googleapis.com{query}&type=video&maxResults=6&key=${API_KEY}`;
  
  // Append category ID if the user selected one
  if (category) {
    url += `&videoCategoryId=${category}`;
  }

  const response = await fetch(url);
  const data = await response.json();
  displayResults(data.items);
};
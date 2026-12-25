let allData =[];
let computerBranches = new Set();
let otherBranches = new Set();

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Fetch all three JSON files concurrently
        const [resMerged, resComp, resOther] = await Promise.all([
            fetch('merged_data.json'),
            fetch('computer_branches.json'),
            fetch('other_branches.json')
        ]);

        allData = await resMerged.json();
        const compArray = await resComp.json();
        const otherArray = await resOther.json();

        // Convert branch arrays to Sets for extremely fast O(1) lookups
        computerBranches = new Set(compArray);
        otherBranches = new Set(otherArray);

        // Update UI
        document.getElementById('status').style.display = 'none';
        document.getElementById('filtersSection').style.display = 'grid';

        populateDropdowns();
        
        // Setup Event Listeners
        document.getElementById('applyFilters').addEventListener('click', applyFilters);
        
        // Cascade effect: Update exact colleges when "College Type" changes
        document.getElementById('collegeType').addEventListener('change', updateCollegeNames);

    } catch (error) {
        document.getElementById('status').innerText = "Error loading data. Check console & ensure files exist.";
        document.getElementById('status').style.color = "red";
        console.error("Error fetching data:", error);
    }
});

function populateDropdowns() {
    const types = new Set();
    const colleges = new Set();
    const quotas = new Set();
    const categories = new Set();
    const individualBranches = new Set();
    const genders = new Set();

    // Extract unique properties from the main data payload
    allData.forEach(row => {
        if (row.CollageType) types.add(row.CollageType);
        if (row.Name) colleges.add(row.Name);
        if (row.Quota) quotas.add(row.Quota);
        if (row.Category) categories.add(row.Category);
        if (row.Branch) individualBranches.add(row.Branch);
        if (row.Gender) genders.add(row.Gender);
    });

    fillSelect('collegeType', [...types].sort());
    fillSelect('collegeName', [...colleges].sort());
    fillSelect('quota', [...quotas].sort());
    fillSelect('category', [...categories].sort());
    fillSelect('gender',[...genders].sort());

    // Populate branch dropdown (Computer Related is already hardcoded at the top)
    const branchSelect = document.getElementById('branch');
    const sortedBranches = [...individualBranches].sort();
    
    sortedBranches.forEach(branch => {
        const option = document.createElement('option');
        option.value = branch;
        option.textContent = branch;
        branchSelect.appendChild(option);
    });
}

function updateCollegeNames() {
    const selectedType = document.getElementById('collegeType').value;
    const collegeSelect = document.getElementById('collegeName');
    
    // Clear current options except the first one
    collegeSelect.innerHTML = '<option value="">All Colleges</option>';

    const filteredColleges = new Set();
    allData.forEach(row => {
        if (!selectedType || row.CollageType === selectedType) {
            filteredColleges.add(row.Name);
        }
    });

    fillSelect('collegeName', [...filteredColleges].sort(), false);
}

function fillSelect(elementId, values, clearFirst = false) {
    const select = document.getElementById(elementId);
    if (clearFirst) select.innerHTML = '<option value="">All</option>';
    values.forEach(val => {
        const option = document.createElement('option');
        option.value = val;
        option.textContent = val;
        select.appendChild(option);
    });
}

function applyFilters() {
    const type = document.getElementById('collegeType').value;
    const name = document.getElementById('collegeName').value;
    const branch = document.getElementById('branch').value;
    const quota = document.getElementById('quota').value;
    const category = document.getElementById('category').value;
    const gender = document.getElementById('gender').value;
    const minRank = parseInt(document.getElementById('minRank').value);
    const maxRank = parseInt(document.getElementById('maxRank').value);

    const filteredData = allData.filter(row => {
        if (type && row.CollageType !== type) return false;
        if (name && row.Name !== name) return false;
        if (quota && row.Quota !== quota) return false;
        if (category && row.Category !== category) return false;
        if (gender && row.Gender !== gender) return false;

        if (branch) {
            if (branch === 'COMPUTER_RELATED') {
                // Return false if the row's branch is NOT in our computer branches list
                if (!computerBranches.has(row.Branch)) return false;
            } else {
                // Otherwise do exact string matching
                if (row.Branch !== branch) return false;
            }
        }

        // Using parseInt helps strip out JOSAA suffixes safely like 'P' (e.g. '120P' becomes 120)
        const closeRank = parseInt(row.CloseRank);
        if (!isNaN(minRank) && closeRank < minRank) return false;
        if (!isNaN(maxRank) && closeRank > maxRank) return false;

        return true;
    });

    // Sort heavily by close rank ascending
    filteredData.sort((a, b) => parseInt(a.CloseRank) - parseInt(b.CloseRank));

    renderTable(filteredData);
}

function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    document.getElementById('resultCount').innerText = `Displaying ${data.length} results`;
    
    // Quick DOM refresh
    tbody.innerHTML = '';

    // Utilize DocumentFragment for major performance boosts on large renders
    const fragment = document.createDocumentFragment();

    data.forEach(row => {
        const tr = document.createElement('tr');
        
        // Create table cells
        tr.innerHTML = `
            <td title="${row.Name}">${row.Name}</td>
            <td>${row.CollageType}</td>
            <td title="${row.Branch}">${row.Branch}</td>
            <td>${row.Quota}</td>
            <td>${row.Category}</td>
            <td>${row.Gender}</td>
            <td>${row.OpenRank}</td>
            <td><strong>${row.CloseRank}</strong></td>
        `;
        
        fragment.appendChild(tr);
    });

    tbody.appendChild(fragment);
}
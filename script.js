document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const container = document.getElementById('layout-container');
    const cssOutput = document.getElementById('css-output');
    const gapValueDisplay = document.getElementById('gap-value');
    const addItemBtn = document.getElementById('add-item-btn');
    const removeItemBtn = document.getElementById('remove-item-btn');
    const resetBtn = document.getElementById('reset-btn');
    const copyBtn = document.getElementById('copy-code-btn');
    const toast = document.getElementById('toast');
    
    // Mode Switcher Elements
    const modeBtns = document.querySelectorAll('.mode-btn');
    const headerModeTitle = document.getElementById('header-mode-title');
    const flexControlsSection = document.getElementById('flex-controls');
    const gridControlsSection = document.getElementById('grid-controls');
    
    // Controls Inputs
    const selects = document.querySelectorAll('select');
    const gapInput = document.getElementById('gap');

    // Default configuration
    const defaultFlexConfig = {
        mode: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        flexWrap: 'nowrap',
        alignContent: 'stretch',
        gap: '10px'
    };

    const defaultGridConfig = {
        mode: 'grid',
        gridTemplateColumns: 'none',
        gridTemplateRows: 'none',
        justifyContentGrid: 'stretch',
        alignContentGrid: 'stretch',
        justifyItemsGrid: 'stretch',
        alignItemsGrid: 'stretch',
        gap: '10px'
    };

    // Current Mode
    let currentMode = 'flex'; // 'flex' or 'grid'

    // Separate States
    let flexState = { ...defaultFlexConfig };
    let gridState = { ...defaultGridConfig };

    let itemCount = 4;

    // Functions
    const updateCSS = () => {
        let cssStr = `.container {\n    display: ${currentMode};`;
        
        if (currentMode === 'flex') {
            if (flexState.flexDirection && flexState.flexDirection !== 'row') cssStr += `\n    flex-direction: ${flexState.flexDirection};`;
            else cssStr += `\n    flex-direction: row;`;
            
            if (flexState.justifyContent && flexState.justifyContent !== 'flex-start') cssStr += `\n    justify-content: ${flexState.justifyContent};`;
            else cssStr += `\n    justify-content: flex-start;`;
            
            if (flexState.alignItems && flexState.alignItems !== 'stretch') cssStr += `\n    align-items: ${flexState.alignItems};`;
            else cssStr += `\n    align-items: stretch;`;

            if (flexState.flexWrap && flexState.flexWrap !== 'nowrap') cssStr += `\n    flex-wrap: ${flexState.flexWrap};`;
            else cssStr += `\n    flex-wrap: nowrap;`;

            if (flexState.alignContent && flexState.alignContent !== 'stretch') cssStr += `\n    align-content: ${flexState.alignContent};`;
            else cssStr += `\n    align-content: stretch;`;

            cssStr += `\n    gap: ${flexState.gap};\n}`;

        } else if (currentMode === 'grid') {
            if (gridState.gridTemplateColumns && gridState.gridTemplateColumns !== 'none') cssStr += `\n    grid-template-columns: ${gridState.gridTemplateColumns};`;
            
            if (gridState.gridTemplateRows && gridState.gridTemplateRows !== 'none') cssStr += `\n    grid-template-rows: ${gridState.gridTemplateRows};`;
            
            if (gridState.justifyContentGrid && gridState.justifyContentGrid !== 'stretch') cssStr += `\n    justify-content: ${gridState.justifyContentGrid};`;
            
            if (gridState.alignContentGrid && gridState.alignContentGrid !== 'stretch') cssStr += `\n    align-content: ${gridState.alignContentGrid};`;

            if (gridState.justifyItemsGrid && gridState.justifyItemsGrid !== 'stretch') cssStr += `\n    justify-items: ${gridState.justifyItemsGrid};`;
            
            if (gridState.alignItemsGrid && gridState.alignItemsGrid !== 'stretch') cssStr += `\n    align-items: ${gridState.alignItemsGrid};`;
            
            cssStr += `\n    gap: ${gridState.gap};\n}`;
        }

        cssOutput.textContent = cssStr;
    };

    const applyStylesToContainer = () => {
        container.style.display = currentMode;
        container.dataset.mode = currentMode;
        
        if (currentMode === 'flex') {
            container.style.flexDirection = flexState.flexDirection;
            container.style.justifyContent = flexState.justifyContent;
            container.style.alignItems = flexState.alignItems;
            container.style.flexWrap = flexState.flexWrap;
            container.style.alignContent = flexState.alignContent;
            container.style.gap = flexState.gap;

            // Reset grid specific styles on container just in case
            container.style.gridTemplateColumns = '';
            container.style.gridTemplateRows = '';
            container.style.justifyItems = '';
        } else {
            container.style.gridTemplateColumns = gridState.gridTemplateColumns !== 'none' ? gridState.gridTemplateColumns : '';
            container.style.gridTemplateRows = gridState.gridTemplateRows !== 'none' ? gridState.gridTemplateRows : '';
            
            // In Grid, justify-content, align-content, justify-items, align-items
            container.style.justifyContent = gridState.justifyContentGrid;
            container.style.alignContent = gridState.alignContentGrid;
            container.style.justifyItems = gridState.justifyItemsGrid;
            container.style.alignItems = gridState.alignItemsGrid;
            
            container.style.gap = gridState.gap;
            
            // Reset flex styles
            container.style.flexDirection = '';
            container.style.flexWrap = '';
        }

        updateCSS();
    };

    const handleControlChange = (e) => {
        const prop = e.target.dataset.property;
        let value = e.target.value;
        
        if (e.target.dataset.unit) {
             value += e.target.dataset.unit;
        }

        if (prop === 'gap') {
             gapValueDisplay.textContent = value;
             flexState.gap = value;
             gridState.gap = value;
        } else {
             // Assign to correct state object depending on active mode and prop
             if (currentMode === 'flex') {
                 flexState[prop] = value;
             } else {
                 gridState[prop] = value;
             }
        }

        applyStylesToContainer();
    };

    const setMode = (mode) => {
        currentMode = mode;

        // Update titles and classes
        modeBtns.forEach(btn => {
            if(btn.dataset.mode === mode) btn.classList.add('active');
            else btn.classList.remove('active');
        });

        if (mode === 'flex') {
            headerModeTitle.textContent = 'Flexbox';
            flexControlsSection.style.display = 'block';
            gridControlsSection.style.display = 'none';
            // Sync gap UI
            gapInput.value = parseInt(flexState.gap);
            gapValueDisplay.textContent = flexState.gap;
        } else {
            headerModeTitle.textContent = 'CSS Grid';
            flexControlsSection.style.display = 'none';
            gridControlsSection.style.display = 'block';
            // Sync gap UI
            gapInput.value = parseInt(gridState.gap);
            gapValueDisplay.textContent = gridState.gap;
        }

        applyStylesToContainer();
    };

    const addItem = () => {
        itemCount++;
        const el = document.createElement('div');
        el.className = 'layout-item';
        el.textContent = itemCount;
        container.appendChild(el);
    };

    const removeItem = () => {
        if (itemCount > 1) {
            container.removeChild(container.lastChild);
            itemCount--;
        }
    };

    const resetControls = () => {
        if (currentMode === 'flex') {
            flexState = { ...defaultFlexConfig };
        } else {
            gridState = { ...defaultGridConfig };
        }
        
        // Reset DOM elements for current mode
        const activeControls = currentMode === 'flex' ? flexControlsSection : gridControlsSection;
        activeControls.querySelectorAll('select').forEach(select => {
            select.value = select.options[0].value;
        });
        
        gapInput.value = 10;
        gapValueDisplay.textContent = '10px';
        flexState.gap = '10px';
        gridState.gap = '10px';

        // Reset items
        container.innerHTML = '';
        itemCount = currentMode === 'flex' ? 4 : 6; // slightly more items by default 
        for (let i = 1; i <= itemCount; i++) {
            const el = document.createElement('div');
            el.className = 'layout-item';
            el.textContent = i;
            container.appendChild(el);
        }

        applyStylesToContainer();
    };

    const copyCode = () => {
        navigator.clipboard.writeText(cssOutput.textContent).then(() => {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    };

    // Event Listeners
    modeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => setMode(e.target.dataset.mode));
    });

    selects.forEach(select => {
        select.addEventListener('change', handleControlChange);
    });

    gapInput.addEventListener('input', handleControlChange);
    addItemBtn.addEventListener('click', addItem);
    removeItemBtn.addEventListener('click', removeItem);
    resetBtn.addEventListener('click', resetControls);
    copyBtn.addEventListener('click', copyCode);

    // Initial render
    setMode('flex');
});

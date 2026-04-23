document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const container = document.getElementById('flex-container');
    const cssOutput = document.getElementById('css-output');
    const gapValueDisplay = document.getElementById('gap-value');
    const addItemBtn = document.getElementById('add-item-btn');
    const removeItemBtn = document.getElementById('remove-item-btn');
    const resetBtn = document.getElementById('reset-btn');
    const copyBtn = document.getElementById('copy-code-btn');
    const toast = document.getElementById('toast');
    
    // Controls Inputs
    const selects = document.querySelectorAll('select');
    const gapInput = document.getElementById('gap');

    // Default configuration
    const defaultConfig = {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        flexWrap: 'nowrap',
        alignContent: 'stretch',
        gap: '10px'
    };

    // Current State
    let state = { ...defaultConfig };
    let itemCount = 3;

    // Functions
    const updateCSS = () => {
        // Build CSS String
        let cssStr = `.flex-container {\n    display: flex;`;
        
        // Add only non-default properties or everything for clarity (everything for learning is better)
        if (state.flexDirection && state.flexDirection !== 'row') cssStr += `\n    flex-direction: ${state.flexDirection};`;
        else cssStr += `\n    flex-direction: row;`;
        
        if (state.justifyContent && state.justifyContent !== 'flex-start') cssStr += `\n    justify-content: ${state.justifyContent};`;
        else cssStr += `\n    justify-content: flex-start;`;
        
        if (state.alignItems && state.alignItems !== 'stretch') cssStr += `\n    align-items: ${state.alignItems};`;
        else cssStr += `\n    align-items: stretch;`;

        if (state.flexWrap && state.flexWrap !== 'nowrap') cssStr += `\n    flex-wrap: ${state.flexWrap};`;
        else cssStr += `\n    flex-wrap: nowrap;`;

        if (state.alignContent && state.alignContent !== 'stretch') cssStr += `\n    align-content: ${state.alignContent};`;
        else cssStr += `\n    align-content: stretch;`;
        
        cssStr += `\n    gap: ${state.gap};\n}`;

        cssOutput.textContent = cssStr;
    };

    const applyStylesToContainer = () => {
        container.style.flexDirection = state.flexDirection;
        container.style.justifyContent = state.justifyContent;
        container.style.alignItems = state.alignItems;
        container.style.flexWrap = state.flexWrap;
        container.style.alignContent = state.alignContent;
        container.style.gap = state.gap;
        
        updateCSS();
    };

    const handleControlChange = (e) => {
        const prop = e.target.dataset.property;
        let value = e.target.value;
        
        if (e.target.dataset.unit) {
             value += e.target.dataset.unit;
             if (prop === 'gap') {
                 gapValueDisplay.textContent = value;
             }
        }

        state[prop] = value;
        applyStylesToContainer();
    };

    const addItem = () => {
        itemCount++;
        const el = document.createElement('div');
        el.className = 'flex-item';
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
        state = { ...defaultConfig };
        
        // Reset DOM elements
        selects.forEach(select => {
            select.value = select.options[0].value; // set to first option
        });
        
        gapInput.value = 10;
        gapValueDisplay.textContent = '10px';

        // Reset items
        container.innerHTML = '';
        itemCount = 3;
        for (let i = 1; i <= itemCount; i++) {
            const el = document.createElement('div');
            el.className = 'flex-item';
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
    selects.forEach(select => {
        select.addEventListener('change', handleControlChange);
    });

    gapInput.addEventListener('input', handleControlChange);
    addItemBtn.addEventListener('click', addItem);
    removeItemBtn.addEventListener('click', removeItem);
    resetBtn.addEventListener('click', resetControls);
    copyBtn.addEventListener('click', copyCode);

    // Initial render
    applyStylesToContainer();
});

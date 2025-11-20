import { Widget } from "./Widget.js";

/**
 * A widget that teaches students how to store and change a value in a variable.
 * Students can interact with buttons to change the variable value and see visual feedback.
 */
export class VariableWidget extends Widget {
    constructor(container, page) {
        super(container, page);

        this.SELECTORS = Object.freeze({
            VALUE_DISPLAY: '.variable-value',
            SET_BUTTON: '.button-set',
            INCREASE_BUTTON: '.button-increase',
            DECREASE_BUTTON: '.button-decrease',
            INPUT_FIELD: '.variable-input'
        });

        this.elements = {
            valueDisplay: null,
            setButton: null,
            increaseButton: null,
            decreaseButton: null,
            inputField: null
        };

        // Store the current variable value
        this.state = {
            value: 0
        };

        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.updateDisplay();
    }

    cacheElements() {
        this.elements.valueDisplay = this.container.querySelector(this.SELECTORS.VALUE_DISPLAY);
        this.elements.setButton = this.container.querySelector(this.SELECTORS.SET_BUTTON);
        this.elements.increaseButton = this.container.querySelector(this.SELECTORS.INCREASE_BUTTON);
        this.elements.decreaseButton = this.container.querySelector(this.SELECTORS.DECREASE_BUTTON);
        this.elements.inputField = this.container.querySelector(this.SELECTORS.INPUT_FIELD);
    }

    bindEvents() {
        if (this.elements.setButton) {
            this.elements.setButton.addEventListener('click', () => this.handleSetValue());
        }
        if (this.elements.increaseButton) {
            this.elements.increaseButton.addEventListener('click', () => this.handleIncrease());
        }
        if (this.elements.decreaseButton) {
            this.elements.decreaseButton.addEventListener('click', () => this.handleDecrease());
        }
        if (this.elements.inputField) {
            this.elements.inputField.addEventListener('input', () => this.handleInputChange());
        }
    }

    handleSetValue() {
        if (this.elements.inputField) {
            const newValue = parseInt(this.elements.inputField.value) || 0;
            this.setState(newValue);
            this.page.playActionSound();
        }
    }

    handleIncrease() {
        this.setState(this.state.value + 1);
        this.page.playActionSound();
    }

    handleDecrease() {
        this.setState(this.state.value - 1);
        this.page.playActionSound();
    }

    handleInputChange() {
        // Update display as user types (optional - for real-time feedback)
        if (this.elements.inputField) {
            const newValue = parseInt(this.elements.inputField.value) || 0;
            this.updateDisplay(newValue);
        }
    }

    setState(newValue) {
        this.state.value = newValue;
        this.updateDisplay();
        this.animateChange();
    }

    updateDisplay(value = this.state.value) {
        if (this.elements.valueDisplay) {
            this.elements.valueDisplay.textContent = value;
        }
        if (this.elements.inputField) {
            this.elements.inputField.value = value;
        }
    }

    animateChange() {
        if (this.elements.valueDisplay) {
            this.elements.valueDisplay.classList.add('value-changed');
            setTimeout(() => {
                this.elements.valueDisplay.classList.remove('value-changed');
            }, 300);
        }
    }
}


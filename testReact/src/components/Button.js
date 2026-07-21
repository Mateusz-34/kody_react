import React, { Component } from "react";

class Button extends Component {
    constructor(props) {
        super(props);
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        alert('Btn was clicked');
    }

    render() {
        const bigColor = this.props.bigColor;

        return (
            <button
                className="btn"
                style={{ backgroundColor: bigColor }}
                onClick={this.handleClick}
            >
                {this.props.label}
            </button>
        );
    }
}

export default Button;
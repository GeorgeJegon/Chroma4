class Piece {
	constructor(x, y, type, color) {
		this.color = color;
		this.x = x;
		this.y = y;

		this.el = document.createElementNS("http://www.w3.org/2000/svg","use");
		this.el.setAttribute("href", `#${type}`);
		this.el.setAttribute("x", x);
		this.el.setAttribute("y", y);
		this.el.setAttribute("fill", color);
		this.el.setAttribute("draggable", true);
		this.el.classList.add("piece", "draggable");

		this.rotated = false;
	}

	init() {
		this.bbox = this.el.getBBox();
	}

	onClick() {
		if (this.rotated) {
			this.el.removeAttribute("transform");
		} else {
			this.el.setAttribute("transform", `rotate(90) translate(${-(this.bbox.x - this.bbox.y)} -${this.bbox.x + this.bbox.height + this.bbox.y})`);
		}
		this.rotated = !this.rotated;
	}

	bringToFront() {
		this.el.parentNode.appendChild(this.el);
	}

	onDrag(e) {
		if (this.clicked) {
			if (this.rotated) {
				this.x += e.movementY;
				this.y -= e.movementX;
			} else {
				this.x += e.movementX;
				this.y += e.movementY;
			}
			this.el.setAttribute("x", this.x);
			this.el.setAttribute("y", this.y);
		}
	}

	enableDrag() {
		this.el.addEventListener('pointerdown', (e) => {
			this.clicked = true;
			this.bringToFront();
		});

		this.el.addEventListener('pointermove', (e) => {
			this.dragging = this.clicked && true;
			this.onDrag(e);
		});

		this.el.addEventListener('pointerup', (e) => {
			if (this.dragging) {
				this.bbox = this.el.getBBox();
			} else {
				this.onClick();
			} 
			this.clicked = false;
		});
	}
}
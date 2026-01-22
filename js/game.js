class Game {
	constructor(svgObject) {
		this.svg = svgObject;
		this.pieces = [];

		this.pieces.push(new Piece(500,0,"triplet","#325ea8"));
		this.pieces.push(new Piece(500,245,"triplet","#325ea8"));
		this.pieces.push(new Piece(585,0,"doublet","#325ea8"));
		this.pieces.push(new Piece(585,161,"doublet","#325ea8"));
		this.pieces.push(new Piece(585,323,"singlet","#325ea8"));
		this.pieces.push(new Piece(585,405,"singlet","#325ea8"));
		this.pieces.push(new Piece(670,0,"singlet","#325ea8"));

		this.pieces.push(new Piece(755,0,"doublet","#FF0000"));
		this.pieces.push(new Piece(755,161,"doublet","#FF0000"));
		this.pieces.push(new Piece(755,323,"singlet","#FF0000"));
		this.pieces.push(new Piece(755,405,"singlet","#FF0000"));

		this.pieces.push(new Piece(840,0,"triplet","#2c7317"));
		this.pieces.push(new Piece(840,245,"triplet","#2c7317"));
		this.pieces.push(new Piece(925,0,"doublet","#2c7317"));
		this.pieces.push(new Piece(925,165,"doublet","#2c7317"));

		this.pieces.push(new Piece(1010,0,"triplet","#ebd61c"));
		this.pieces.push(new Piece(1010,245,"triplet","#ebd61c"));
		this.pieces.push(new Piece(1095,0,"singlet","#ebd61c"));
		
		this.pieces.forEach(piece => {
			this.svg.appendChild(piece.el);
			piece.init();
			piece.enableDrag();
		});
	}
}
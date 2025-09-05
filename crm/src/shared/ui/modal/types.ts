export type Properties = {
	open?: boolean
}

export type Emits = {
	close: []
}

export type ModalKey = {
	open: boolean
	close: () => void
}

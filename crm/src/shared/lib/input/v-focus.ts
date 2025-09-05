import type { Directive } from 'vue'

export const vFocus: Directive<HTMLInputElement, boolean> = {
	mounted(element, { value }) {
		if (value) element.focus()
	}
}

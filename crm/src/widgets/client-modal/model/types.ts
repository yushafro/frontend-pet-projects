type Contact = {
	type: 'tel' | 'email' | 'facebook' | 'vk' | 'other'
}

export type Store = {
	name: string
	surname: string
	patronymic: string
	contacts: Contact[]
	id: string
}

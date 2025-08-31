import { create } from "zustand";
import { mountStoreDevtool } from "simple-zustand-devtools";

export interface ContactRecord {
	firstName: string;
	lastName: string;
	phoneNumber: string;
	id: number;
}

interface ContactStore {
	contacts: ContactRecord[];
	contactUpdate: ContactRecord | {};
	addContact: (data: ContactRecord) => void;
	deleteContact: (id: number) => void;
	updateContact: (data: ContactRecord) => void;
	sortContacts: (sortOrder: string) => void;
}

const useContactStore = create<ContactStore>((set) => ({
	contacts: [],
	contactUpdate: {},
	addContact: (data) =>
		set((store) => ({ contacts: [data, ...store.contacts] })),
	deleteContact: (id) =>
		set((store) => ({
			contacts: store.contacts.filter((contact) => contact.id !== id),
		})),
	updateContact: (data) =>
		set((store) => ({
			contacts: store.contacts.map((contact) =>
				contact.id === data.id ? data : contact
			),
		})),
	sortContacts: (sortOrder) => {
		if (sortOrder === "Ascending")
			set((store) => ({
				contacts: store.contacts.sort((a, b) =>
					a.firstName.localeCompare(b.lastName)
				),
			}));
		else
			set((store) => ({
				contacts: store.contacts.sort((a, b) =>
					b.firstName.localeCompare(a.lastName)
				),
			}));
	},
}));

if (process.env.NODE_ENV === "development")
	mountStoreDevtool("ContactStore", useContactStore);

export default useContactStore;

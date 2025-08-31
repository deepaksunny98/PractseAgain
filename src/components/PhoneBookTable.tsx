import React, { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import useContactStore, { ContactRecord } from "../store/contactStore";
import Dropdown from "./Dropdown";

const PhoneBookTable = () => {
	const navigate = useNavigate();
	let contacts = useContactStore((s) => s.contacts);
	const { deleteContact, sortContacts } = useContactStore();
	const sortOrder = ["Ascending", "Decending"];

	return (
		<div className='container'>
			<button
				className='btn btn-primary'
				onClick={() => navigate("/")}
			>
				Add
			</button>
			<Dropdown
				data={sortOrder}
				onSelect={(sortOrder) => sortContacts(sortOrder)}
			/>
			<table className='table'>
				<thead>
					<tr>
						<th scope='col'>First Name</th>
						<th scope='col'>Last Name</th>
						<th scope='col'>Phone Number</th>
						<th scope='col'></th>
						<th scope='col'></th>
					</tr>
				</thead>
				<tbody>
					{contacts.map((contact) => (
						<tr key={contact.id}>
							<td>{contact.firstName}</td>
							<td>{contact.lastName}</td>
							<td>{contact.phoneNumber}</td>
							<td>
								<button
									className='btn btn-primary'
									onClick={() => {
										navigate(
											`/?firstName=${contact.firstName}&lastName=${contact.lastName}&phoneNumber=${contact.phoneNumber}&id=${contact.id}`
										);
									}}
								>
									Update
								</button>
							</td>
							<td>
								<button
									className='btn btn-danger'
									onClick={() => deleteContact(contact.id)}
								>
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default PhoneBookTable;

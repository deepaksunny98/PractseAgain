import React, { FormEvent, useRef, useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { z } from "zod";
import useContactStore, { ContactRecord } from "../store/contactStore";
import { useNavigate, useSearchParams } from "react-router-dom";

const schema = z.object({
	firstName: z
		.string({ invalid_type_error: "Enter first name" })
		.min(3, { message: "First Name must be 3 characters" }),
	lastName: z
		.string({ invalid_type_error: "Enter last name" })
		.min(3, { message: "Last Name must be 3 characters" }),
	phoneNumber: z
		.string({ invalid_type_error: "Enter phone number" })
		.min(3, { message: "Phone Number must be 3 characters" }),
});

type FormData = z.infer<typeof schema>;

const ContactForm = () => {
	const [searchParams] = useSearchParams();

	const firstName = searchParams.get("firstName") || "";
	const lastName = searchParams.get("lastName") || "";
	const phoneNumber = searchParams.get("phoneNumber") || "";
	const id = searchParams.get("id") || "";

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>({
		defaultValues: {
			firstName,
			lastName,
			phoneNumber,
		},
	});

	const { addContact, updateContact } = useContactStore();
	const navigate = useNavigate();

	const onSubmit = (data: FieldValues) => {
		let contact = {};
		if (id) {
			contact = { ...data, id: parseInt(id) };
			updateContact(contact as ContactRecord);
		} else {
			contact = { ...data, id: Date.now() };
			addContact(contact as ContactRecord);
		}

		navigate("/entries");
	};

	return (
		<form
			className='container'
			onSubmit={handleSubmit(onSubmit)}
		>
			<div className='form-group'>
				<label htmlFor='firstName'>First Name:</label>
				<input
					type='text'
					className='form-control mt-2'
					id='firstName'
					placeholder='Enter first name...'
					{...register("firstName")}
				/>
				{errors.firstName && (
					<p className='text-danger'>{errors.firstName.message}</p>
				)}
			</div>
			<div className='form-group my-3'>
				<label htmlFor='lastName'>Last Name:</label>
				<input
					type='text'
					className='form-control mt-2'
					id='lastName'
					placeholder='Enter last name...'
					{...register("lastName")}
				/>
				{errors.lastName && (
					<p className='text-danger'>{errors.lastName.message}</p>
				)}
			</div>
			<div className='form-group my-3'>
				<label htmlFor='phoneNumber'>Phone Number:</label>
				<input
					type='text'
					className='form-control mt-2'
					id='phoneNumber'
					placeholder='Enter phone number...'
					{...register("phoneNumber")}
				/>
				{errors.phoneNumber && (
					<p className='text-danger'>{errors.phoneNumber.message}</p>
				)}
			</div>

			<button
				type='submit'
				className='btn btn-primary'
			>
				Submit
			</button>
		</form>
	);
};

export default ContactForm;

import React from "react";

interface Props {
	data: string[];
	onSelect: (data: string) => void;
}

const Dropdown = ({ data, onSelect }: Props) => {
	return (
		<select
			className='form-control '
			id='exampleFormControlSelect1'
			style={{ display: "inline", width: "12rem", marginLeft: "1rem" }}
			onChange={(e) => onSelect(e.target.value)}
		>
			<option value=''>Select sort order</option>
			{data.map((d) => (
				<option key={d}>{d}</option>
			))}
		</select>
	);
};

export default Dropdown;

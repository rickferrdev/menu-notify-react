import type React from "react"

import Tags from "../Tags/Tags"

type CardProps = {
	title: string
	description: string
	tags: string[]
}

const Card: React.FC<CardProps> = ({ title, description, tags }) => {
	return (
		<>
			<div className='border-l-4 border-l-zinc-500 rounded-l-md bg-zinc-800 w-full p-4 font-rubik space-y-2'>
				<h2 className='font-semibold text-zinc-200 text-lg sm:text-xl tracking-wide'>{title}</h2>
				<p className='font-medium text-zinc-400 text-sm sm:text-base leading-relaxed tracking-tight'>{description}</p>
				<Tags items={tags} />
			</div>
		</>
	)
}

export default Card

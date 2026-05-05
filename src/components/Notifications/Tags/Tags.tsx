import type React from "react"

type TagsProps = {
	items: string[]
}

const Tags: React.FC<TagsProps> = ({ items }) => {
	return (
		<>
			<div className='flex flex-wrap items-center gap-2 pt-2'>
				{items.map((item, index) => (
					<span
						key={`${item}-${index}`}
						className="inline-flex items-center rounded-full border border-zinc-500 bg-zinc-900/60 px-2.5 py-1 text-xs font-medium leading-none text-zinc-400 sm:text-sm"
					>
						{item}
					</span>
				))}
			</div>
		</>
	)
}

export default Tags

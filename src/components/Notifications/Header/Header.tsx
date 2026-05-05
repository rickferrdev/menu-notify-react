import type React from "react"

const Header: React.FC = () => {
	return (
		<>
			<div className='flex flex-col gap-4 sm:gap-6 justify-center items-start'>
				<div>
					<h1 className='text-xl sm:text-2xl font-bold font-rubik text-zinc-300 leading-relaxed tracking-wide'>Notifications</h1>
				</div>
			</div>
		</>
	)
}

export default Header

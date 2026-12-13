import Image from "next/image";

const ResponsiveLogo = () => {
	return (
		<div className="flex items-center">
			<Image
				src="/title.png"
				alt="Title card with logo and name"
				height={20}
				width={105}
				className="hidden lg:block aspect-auto"
				priority
			/>
			<Image src="/logo_xmas.webp" alt="Logo" height={40} width={40} className="h-10 lg:hidden aspect-auto" priority />
		</div>
	);
};

export default ResponsiveLogo;

import { Button, Container, Flex, HStack, Text, useColorMode } from "@chakra-ui/react";
import { Link } from "react-router-dom";

import { PlusSquareIcon } from "@chakra-ui/icons";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
	const { colorMode, toggleColorMode } = useColorMode();
	const bgColor = useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)");
	const borderColor = useColorModeValue("gray.200", "gray.700");

	return (
		<Flex
			h={16}
			alignItems={"center"}
			justifyContent={"space-between"}
			position={"sticky"}
			top={0}
			zIndex={999}
			backdropFilter={"blur(10px)"}
			bg={bgColor}
			borderBottom={"1px solid"}
			borderColor={borderColor}
			transition={"all 0.3s ease"}
		>
			<Container maxW={"1140px"} px={4}>
				<Flex alignItems={"center"} justifyContent={"space-between"} w={"full"}>
					<Text
						fontSize={{ base: "22", sm: "28" }}
						fontWeight={"bold"}
						textTransform={"uppercase"}
						bgGradient={"linear(to-r, cyan.400, blue.500)"}
						bgClip={"text"}
						transition={"all 0.3s ease"}
						_hover={{
							transform: "scale(1.05)",
							cursor: "pointer",
						}}
					>
						<Link to={"/"}>Product Store 🛒</Link>
					</Text>

					<HStack spacing={4} alignItems={"center"}>
						<Link to={"/create"}>
							<Button
								leftIcon={<PlusSquareIcon fontSize={20} />}
								colorScheme={"blue"}
								variant={"outline"}
								_hover={{
									bg: "blue.500",
									color: "white",
									transform: "translateY(-2px)",
									shadow: "lg",
								}}
								transition={"all 0.3s ease"}
							>
								Create
							</Button>
						</Link>
						<Button
							onClick={toggleColorMode}
							variant={"ghost"}
							_hover={{
								bg: colorMode === "light" ? "gray.200" : "gray.700",
								transform: "rotate(20deg)",
							}}
							transition={"all 0.3s ease"}
						>
							{colorMode === "light" ? <IoMoon size='20' /> : <LuSun size='20' />}
						</Button>
					</HStack>
				</Flex>
			</Container>
		</Flex>
	);
};
export default Navbar;

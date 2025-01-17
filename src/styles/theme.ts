import { extendTheme } from "@chakra-ui/react";
import { StepsTheme as Steps } from "chakra-ui-steps";
import { LinksTheme as Links } from "./components/links";

const LegalTheme = extendTheme({
	styles: {
		global: () => ({
			html: {
				height: "100%",
				width: "100%"
			},
			body: {
				height: "100%",
				width: "100%",
				bg: "#f3f3f3"
			},
			"#root": {
				height: "100%",
				width: "100%"
			}
		})
	},
	colors: {
		primary: "rgb(236,122,29)",
		secondary: "rgb(112,112,112)",
		border: "#d7d7d7",
		warning: "rgb(254,192,87)",
		danger: "rgb(255,165,168)",
		orange: {
			400: "#f5904e",
			500: "#dd6b20"
		},
		red: {
			500: "#d56e6e"
		},
		crimson: {
			500: "#db5050",
			600: "#bd4444"
		},
		gray: {
			100: "#f1f1f1",
			200: "#d7d7d7",
			300: "#dddddd",
			400: "#bbbbbb",
			500: "#8f8f8f",
			600: "#808080",
			700: "#606060",
			800: "#404040"
		}
	},
	components: {
		Steps,
		Links
	}
});

export default LegalTheme;

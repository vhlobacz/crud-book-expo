import { StyleSheet } from "react-native";

const theme = {
  primaryColor: "#EF626C",
  defaultRadius: 12,
};

const globalStyles = StyleSheet.create({
  container: {
    backgroundColor: "#F6E8EA",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  altContainer: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 4,
    color: "#22181C",
    textAlign: 'center'
  },
  titleBook: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 4,
    color: "#22181C",
  },
  altTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 4,
    color: "#22181C",
  },
  input: {
    height: 32,
    borderWidth: 1,
    padding: 4,
    borderColor: "#EF626C",
    backgroundColor: "white",
    borderRadius: theme.defaultRadius,
    width: "100%",
    marginTop: 12,
    color: '#22181C'
  },
  button: {
    height: 32,
    padding: 4,
    backgroundColor: "#EF626C",
    borderRadius: theme.defaultRadius,
    width: "100%",
    marginTop: 20
  },
  buttonLogout: {
    height: 32,
    padding: 4,
    backgroundColor: "#EF626C",
    borderRadius: theme.defaultRadius,
    width: "100%",
  },
  buttonText: {
    color: "#F6E8EA",
    textAlign: "center",
  },
  text: {
    color: "#22181C",
    textAlign: "center",
  }
});

export default globalStyles;

function capitalize(str: string) {
    return str.slice(0, 1).toUpperCase() + str.slice(1, str.length)
}

export { capitalize }
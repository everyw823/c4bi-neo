export function generateUID(length, fill) {
    return (fill.repeat(length) + (Math.random() * Math.pow(36, length) << 0).toString(36)).slice(length * -1);
}

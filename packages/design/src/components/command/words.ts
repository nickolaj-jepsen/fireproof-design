/**
 * A command cut up for where its line may break. A word with a hyphen or a path stays in one piece, and comes as a list:
 * one that is too long for a line breaks between its parts, after a sign and not in a name, and not after one that it starts with. The rest is plain text, with
 * its white space, so that all of it together is the command.
 */
export const words = (command: string): (string | string[])[] =>
  command
    .split(/(\S*[-/@#]\S*)/)
    .map((part, i) => (i % 2 ? part.split(/(?<=[^/@#][/@#])(?=[^/@#])/) : part))
    .filter((part) => part !== "");

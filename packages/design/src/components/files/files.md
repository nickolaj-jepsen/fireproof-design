Use files for downloadable files or folder trees. It extends [list](../list/) with `FileFolder` (`fp-files-folder`),
file sizes/actions, and a current-file marker.

- **Use [list](../list/) instead** when each row has only one link (with `code` on the name) or needs a description
  sentence.
- **Row actions are icon buttons** whose hidden label names the file ("Download bag-comb.3mf"), kept in the same order
  so sizes align.
- **Show folder/file icons only when folders exist:** in a flat list every icon would be identical, so omit them.

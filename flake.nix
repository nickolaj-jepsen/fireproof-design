{
  description = "Fireproof, a design system for quiet, readable sites and apps";

  outputs = {flake-parts, ...} @ inputs:
    flake-parts.lib.mkFlake {inherit inputs;} {
      imports = [inputs.treefmt-nix.flakeModule];
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "aarch64-darwin"
      ];

      # Colors without `#`, and font names. `packages/design/scripts/tokens.ts` writes the file.
      flake.lib.theme = builtins.fromJSON (builtins.readFile ./packages/design/theme.json);

      perSystem = {pkgs, ...}: {
        devShells.default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_24
            pkgs.pnpm
          ];
          # The checks draw pages in Chromium. Playwright's own downloads do not run on NixOS.
          CHROMIUM = pkgs.lib.optionalString pkgs.stdenv.hostPlatform.isLinux (pkgs.lib.getExe pkgs.chromium);
        };

        treefmt = {
          projectRootFile = "flake.nix";
          programs = {
            alejandra.enable = true;
            deadnix.enable = true;
            statix.enable = true;
          };
        };
      };
    };

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";

    flake-parts.url = "github:hercules-ci/flake-parts";
    flake-parts.inputs.nixpkgs-lib.follows = "nixpkgs";

    treefmt-nix.url = "github:numtide/treefmt-nix";
    treefmt-nix.inputs.nixpkgs.follows = "nixpkgs";
  };
}

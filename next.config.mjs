import { validateConfig } from "./scripts/config.mjs";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

validateConfig(process.env);
/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);

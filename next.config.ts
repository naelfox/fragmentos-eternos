import type { NextConfig } from "next";
import nextMDX from '@next/mdx'


const withMDX = nextMDX({
  extension: /\.mdx?$/
})


const nextConfig: NextConfig = {
  // output: 'export',
    pageExtensions: ['ts', 'tsx', 'mdx']
};


export default withMDX(nextConfig)
import { NextResponse } from "next/server";

import { providerService } from "@/lib/services/provider-service";

type ProviderDetailRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, { params }: ProviderDetailRouteProps) {
  const { slug } = await params;
  const response = await providerService.getProviderBySlug(slug);

  if (!response.item) {
    return NextResponse.json(response, { status: 404 });
  }

  return NextResponse.json(response);
}

import { render, screen, fireEvent } from "@testing-library/react";
import ProductSection from "./ProductSection";

const mockApi = {
  findAll: () => Promise.resolve([]),
  createProduct: vi.fn(),
  deleteProduct: vi.fn(),
};

beforeEach(() => {
  globalThis.fetch = vi.fn((url: string) => {
    if (url === "/products")
      return Promise.resolve({ json: () => Promise.resolve([]) });
    return Promise.resolve({ json: () => Promise.resolve({}) });
  }) as unknown as typeof fetch;
});

test("상품명이 비어있으면 에러 메시지가 표시된다", async () => {
  render(<ProductSection api={mockApi} />);
  fireEvent.click(screen.getByText("추가"));
  expect(screen.getByText("상품명은 1~100자여야 합니다")).toBeInTheDocument();
});

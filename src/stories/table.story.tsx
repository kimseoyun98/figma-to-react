import * as React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { DataTable, type DataTableColumn } from "../components/ui/data-table";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { DownloadIcon, MoreHorizontalIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

interface PaymentRow extends Record<string, unknown> {
  id: string;
  orderNo: string;
  merchant: string;
  email: string;
  status: "승인완료" | "정산대기" | "취소됨" | "보류";
  method: string;
  amount: number;
  createdAt: string;
}

const SAMPLE_PAYMENTS: PaymentRow[] = [
  {
    id: "pay-1",
    orderNo: "PV-2026-0891",
    merchant: "페이버스 스토어",
    email: "billing@payverse.io",
    status: "승인완료",
    method: "신용카드",
    amount: 245000,
    createdAt: "2026-12-01 14:22",
  },
  {
    id: "pay-2",
    orderNo: "PV-2026-0892",
    merchant: "어반 로스터리",
    email: "ops@urbanroast.kr",
    status: "정산대기",
    method: "계좌이체",
    amount: 1280000,
    createdAt: "2026-12-01 13:50",
  },
  {
    id: "pay-3",
    orderNo: "PV-2026-0893",
    merchant: "스튜디오 모노",
    email: "finance@studiomono.co",
    status: "승인완료",
    method: "간편결제",
    amount: 89000,
    createdAt: "2026-12-01 12:15",
  },
  {
    id: "pay-4",
    orderNo: "PV-2026-0894",
    merchant: "노드랩스 코리아",
    email: "admin@nodelabs.kr",
    status: "취소됨",
    method: "신용카드",
    amount: 450000,
    createdAt: "2026-12-01 11:04",
  },
  {
    id: "pay-5",
    orderNo: "PV-2026-0895",
    merchant: "그린마켓 온라인",
    email: "pay@greenmarket.kr",
    status: "보류",
    method: "가상계좌",
    amount: 3120000,
    createdAt: "2026-12-01 10:42",
  },
  {
    id: "pay-6",
    orderNo: "PV-2026-0896",
    merchant: "클라우드독스",
    email: "accounts@clouddocs.io",
    status: "승인완료",
    method: "신용카드",
    amount: 670000,
    createdAt: "2026-11-30 19:30",
  },
  {
    id: "pay-7",
    orderNo: "PV-2026-0897",
    merchant: "리빙하우스",
    email: "settlement@livinghouse.kr",
    status: "정산대기",
    method: "간편결제",
    amount: 195000,
    createdAt: "2026-11-30 17:18",
  },
];

const STATUS_BADGE_MAP: Record<
  PaymentRow["status"],
  "primary" | "secondary" | "outline" | "destructive"
> = {
  승인완료: "primary",
  정산대기: "secondary",
  보류: "outline",
  취소됨: "destructive",
};

function InteractiveDataTableDemo({
  selectable,
  searchable,
  paginated,
  loading,
}: {
  selectable: boolean;
  searchable: boolean;
  paginated: boolean;
  loading: boolean;
}) {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["pay-1"]);

  const columns: DataTableColumn<PaymentRow>[] = [
    {
      id: "orderNo",
      header: "주문번호",
      accessorKey: "orderNo",
      sortable: true,
      cell: (row) => (
        <span className="font-mono text-xs font-medium text-foreground">
          {row.orderNo}
        </span>
      ),
    },
    {
      id: "merchant",
      header: "가맹점",
      accessorKey: "merchant",
      sortable: true,
      cell: (row) => (
        <div className="flex flex-col">
          <span className="font-medium text-foreground">{row.merchant}</span>
          <span className="text-xs text-muted-foreground">{row.email}</span>
        </div>
      ),
    },
    {
      id: "status",
      header: "상태",
      accessorKey: "status",
      sortable: true,
      cell: (row) => (
        <Badge variant={STATUS_BADGE_MAP[row.status]}>{row.status}</Badge>
      ),
    },
    {
      id: "method",
      header: "결제수단",
      accessorKey: "method",
      sortable: true,
    },
    {
      id: "amount",
      header: "결제금액",
      accessorKey: "amount",
      sortable: true,
      align: "right",
      cell: (row) => (
        <span className="font-mono font-semibold text-foreground">
          ₩{row.amount.toLocaleString("ko-KR")}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      align: "right",
      width: "48px",
      cell: () => (
        <button
          type="button"
          className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="행 더보기"
        >
          <MoreHorizontalIcon className="size-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="w-full max-w-4xl p-2">
      <DataTable
        data={SAMPLE_PAYMENTS}
        columns={columns}
        selectable={selectable}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        searchable={searchable}
        searchPlaceholder="가맹점, 주문번호, 결제수단 검색..."
        paginated={paginated}
        pageSize={5}
        loading={loading}
        toolbarActions={
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
            <DownloadIcon className="size-3.5" />
            CSV 내보내기
          </Button>
        }
      />
    </div>
  );
}

const BASIC_INVOICES = [
  { invoice: "INV-001", status: "결제완료", method: "법인카드", amount: "₩250,000" },
  { invoice: "INV-002", status: "대기중", method: "계좌이체", amount: "₩150,000" },
  { invoice: "INV-003", status: "결제완료", method: "간편결제", amount: "₩350,000" },
  { invoice: "INV-004", status: "미결제", method: "신용카드", amount: "₩450,000" },
];

export const tableStory: Story = {
  name: "Table & Data Table",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-6573",
  controls: [
    { type: "boolean", name: "selectable", label: "행 선택 (checkbox)", default: true },
    { type: "boolean", name: "searchable", label: "검색 필터", default: true },
    { type: "boolean", name: "paginated", label: "페이지네이션", default: true },
    { type: "boolean", name: "loading", label: "로딩 스켈레톤", default: false },
  ],
  render: (args) => (
    <InteractiveDataTableDemo
      selectable={Boolean(args.selectable)}
      searchable={Boolean(args.searchable)}
      paginated={Boolean(args.paginated)}
      loading={Boolean(args.loading)}
    />
  ),
  gallery: (
    <div className="flex w-full max-w-3xl flex-col gap-8 p-2">
      {/* 1. 기본 시맨틱 Table */}
      <div className="flex flex-col gap-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. 기본 시맨틱 Table (TableHeader / TableBody / TableFooter)
        </h4>
        <Table bordered>
          <TableCaption>최근 정산 인보이스 내역 (2026년 12월)</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[120px]">인보이스</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>결제수단</TableHead>
              <TableHead align="right">금액</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BASIC_INVOICES.map((item) => (
              <TableRow key={item.invoice}>
                <TableCell className="font-mono font-medium">
                  {item.invoice}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.status === "결제완료"
                        ? "primary"
                        : item.status === "미결제"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>{item.method}</TableCell>
                <TableCell align="right" className="font-mono">
                  {item.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={3}>합계</TableCell>
              <TableCell align="right" className="font-mono font-semibold">
                ₩1,200,000
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  ),
};

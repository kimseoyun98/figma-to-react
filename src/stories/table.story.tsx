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
  type TableCellVisualState,
} from "../components/ui/table";
import { DataTable, type DataTableColumn } from "../components/ui/data-table";
import { Avatar } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import {
  ChevronDownIcon,
  DownloadIcon,
  FileIcon,
  MoreHorizontalIcon,
  SettingsIcon,
  TrashIcon,
} from "../components/ui/icons";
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
  bordered,
  loading,
}: {
  selectable: boolean;
  searchable: boolean;
  paginated: boolean;
  bordered: boolean;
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
      descriptionFn: (row) => row.email,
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
        <span className="font-mono font-medium text-foreground">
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
          className="inline-flex size-7 items-center justify-center rounded-radius-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="행 더보기"
        >
          <MoreHorizontalIcon size={16} />
        </button>
      ),
    },
  ];

  return (
    <div className="w-full max-w-4xl p-xs">
      <DataTable
        data={SAMPLE_PAYMENTS}
        columns={columns}
        bordered={bordered}
        selectable={selectable}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        searchable={searchable}
        searchPlaceholder="가맹점, 주문번호, 결제수단 검색..."
        paginated={paginated}
        pageSize={5}
        loading={loading}
        toolbarActions={
          <Button variant="outline" size="sm" className="gap-xs">
            <DownloadIcon size={14} />
            CSV 내보내기
          </Button>
        }
      />
    </div>
  );
}

const VISUAL_STATES: { state: TableCellVisualState; label: string }[] = [
  { state: "default", label: "Default" },
  { state: "hover", label: "Hover" },
  { state: "active", label: "Active" },
];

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
    { type: "boolean", name: "bordered", label: "외곽 보더 (bordered)", default: true },
    { type: "boolean", name: "loading", label: "로딩 스켈레톤", default: false },
  ],
  code: (args) => `import { DataTable, type DataTableColumn } from "pv-ui-kit";

const columns: DataTableColumn<PaymentRow>[] = [
  { id: "orderNo", header: "주문번호", accessorKey: "orderNo", sortable: true },
  {
    id: "merchant",
    header: "가맹점",
    accessorKey: "merchant",
    descriptionFn: (row) => row.email,
    sortable: true,
  },
  { id: "amount", header: "결제금액", accessorKey: "amount", sortable: true, align: "right" },
];

<DataTable
  data={rows}
  columns={columns}${args.bordered ? "" : "\n  bordered={false}"}${args.selectable ? "\n  selectable" : ""}${args.searchable ? "\n  searchable" : ""}${args.paginated ? "\n  paginated" : ""}${args.loading ? "\n  loading" : ""}
/>`,
  render: (args) => (
    <InteractiveDataTableDemo
      selectable={Boolean(args.selectable)}
      searchable={Boolean(args.searchable)}
      paginated={Boolean(args.paginated)}
      bordered={Boolean(args.bordered)}
      loading={Boolean(args.loading)}
    />
  ),
  gallery: (
    <div className="flex w-full max-w-4xl flex-col gap-xl p-xs">
      {/* 1. Table Header ComponentSet (1999:9215 / 1999:9233) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Table Header (1999:9215 — Text / Sortable / Checkbox / Empty × Left / Right × State)
        </h4>
        <Table bordered>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-28 text-muted-foreground">Variant</TableHead>
              <TableHead>Left (Default / Hover / Active)</TableHead>
              <TableHead align="right">Right (Default / Hover / Active)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-text-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Text · {label}
                </TableCell>
                <TableHead state={state}>Table heading</TableHead>
                <TableHead align="right" state={state}>
                  Table heading
                </TableHead>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-sort-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Sortable · {label}
                </TableCell>
                <TableHead sortable state={state}>
                  Table heading
                </TableHead>
                <TableHead sortable align="right" state={state}>
                  Table heading
                </TableHead>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-cb-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Checkbox · {label}
                </TableCell>
                <TableHead state={state} className="px-xs py-0 leading-none">
                  <Checkbox
                    aria-label={`헤더 체크박스 좌측 ${label}`}
                    checked={state === "active"}
                  />
                </TableHead>
                <TableHead align="right" state={state} className="px-xs py-0 leading-none">
                  <div className="flex justify-end">
                    <Checkbox
                      aria-label={`헤더 체크박스 우측 ${label}`}
                      checked={state === "active"}
                    />
                  </div>
                </TableHead>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {/* 2. Table Cell ComponentSet (1999:9349 / 1999:9350) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Table Cell (1999:9349 — 1 Line / 2 Lines / Checkbox / Slot × Left / Right × State)
        </h4>
        <Table bordered>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-36 text-muted-foreground">Content · State</TableHead>
              <TableHead>Alignment: Left</TableHead>
              <TableHead align="right">Alignment: Right</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`td-1line-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  1 Line · {label}
                </TableCell>
                <TableCell state={state}>Table cell</TableCell>
                <TableCell align="right" state={state}>
                  Table cell
                </TableCell>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`td-2line-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  2 Lines · {label}
                </TableCell>
                <TableCell state={state} description="Table cell">
                  Table cell
                </TableCell>
                <TableCell align="right" state={state} description="Table cell">
                  Table cell
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="hover:bg-transparent">
              <TableCell className="text-xs text-muted-foreground">
                Slot · Default
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge variant="outline">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <div className="flex items-center justify-end gap-xs text-muted-foreground">
                  <FileIcon size={14} />
                  <TrashIcon size={14} />
                  <SettingsIcon size={14} />
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      {/* 3. Figma Data Table Examples (1999:9149) */}
      <section className="flex flex-col gap-md">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. Figma Data Table Examples (Action Icons / Badges / Member Roster)
        </h4>

        {/* Example A: Action Icons */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 A 전체 선택" />
              </TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead sortable state="hover">
                Table heading
              </TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {[0, 1].map((idx) => (
              <TableRow key={`ex-a-${idx}`}>
                <TableCell className="w-2xl px-xs py-0 leading-none">
                  <Checkbox aria-label={`예제 A 행 ${idx + 1}`} />
                </TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell align="right">
                  <div className="inline-flex items-center gap-sm text-foreground">
                    <FileIcon size={14} />
                    <TrashIcon size={14} />
                    <SettingsIcon size={14} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Example B: Badges + Selected Row + More */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 전체 선택" />
              </TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead sortable>Table heading</TableHead>
              <TableHead sortable>Table heading</TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow selected>
              <TableCell className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 행 1" checked />
              </TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge variant="secondary">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <MoreHorizontalIcon size={16} className="inline text-foreground" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 행 2" />
              </TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge
                    variant="secondary"
                    rightIcon={<ChevronDownIcon size={12} />}
                  >
                    Label
                  </Badge>
                  <Badge variant="secondary">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <MoreHorizontalIcon size={16} className="inline text-foreground" />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        {/* Example C: Member Avatar + Count + Amount + Edit/Delete */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="멤버 전체 선택" />
              </TableHead>
              <TableHead>Member</TableHead>
              <TableHead align="right">Count</TableHead>
              <TableHead align="right">Amount</TableHead>
              <TableHead align="right">Amount</TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {[0, 1, 2].map((idx) => (
              <TableRow key={`member-${idx}`}>
                <TableCell className="w-2xl px-xs py-0 leading-none">
                  <Checkbox aria-label={`멤버 ${idx + 1}`} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-xs">
                    <Avatar size="sm" fallback="CN" />
                    <span className="text-sm text-foreground">Name</span>
                  </div>
                </TableCell>
                <TableCell align="right">1</TableCell>
                <TableCell align="right">€0,00</TableCell>
                <TableCell align="right">€0,00</TableCell>
                <TableCell align="right">
                  <div className="inline-flex items-center gap-2xs">
                    <Button variant="outline" size="xs" className="gap-3xs">
                      <SettingsIcon size={12} />
                      Edit
                    </Button>
                    <Button variant="outline" size="xs" className="gap-3xs">
                      <TrashIcon size={12} />
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {/* 4. 기본 시맨틱 Table (TableHeader / TableBody / TableFooter) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          4. 기본 시맨틱 Table (TableHeader / TableBody / TableFooter)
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
      </section>
    </div>
  ),
};

import * as React from "react";
import { cn } from "../../lib/utils";
import { Checkbox } from "./checkbox";
import { Input } from "./input";
import { Button } from "./button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSortDirection,
} from "./table";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "./icons";

/**
 * DataTable — P.V UI Kit Data Table 컴포넌트 (Page `1999:6573`, Frame `1999:9149`)
 *
 * - ComponentSets:
 *   - `Table Header` (`1999:9215` / `1999:9233`): Text / Sortable / Checkbox / Empty × Left / Right × Default / Hover / Active
 *   - `Table Cell` (`1999:9349` / `1999:9350`): Text (1 Line) / Text (2 Lines) / Checkbox / Slot × Left / Right × Default / Hover / Active
 * - 기능:
 *   - 컬럼 기반 선언형 렌더링 (`columns`, `data`, `getRowId`, `descriptionAccessor`)
 *   - 내장 컬럼 정렬 (오름차순 / 내림차순 / 해제)
 *   - 행 다중 선택 (전체 선택 / 부분 선택 indeterminate / 개별 선택)
 *   - 키워드 검색 필터링 툴바 + 커스텀 우측 액션 슬롯
 *   - 내장 클라이언트 페이지네이션, 빈 상태(Empty), 로딩 스켈레톤
 *   - `bordered` 외곽 보더 토글 및 `showRowBorder` 행 구분선 제어
 */

export interface DataTableColumn<T> {
  /** 컬럼 고유 키 */
  id: string;
  /** 헤더 표시 텍스트 또는 노드 */
  header: React.ReactNode;
  /** 데이터 접근자 키 또는 함수 */
  accessorKey?: keyof T;
  accessorFn?: (row: T) => unknown;
  /** 2줄 셀 보조 설명 접근자 (Figma Content: Text 2 Lines) */
  descriptionFn?: (row: T) => React.ReactNode;
  /** 셀 커스텀 렌더러 */
  cell?: (row: T, index: number) => React.ReactNode;
  /** 정렬 가능 여부 */
  sortable?: boolean;
  /** 정렬 기준 함수 (없으면 accessor 값으로 기본 비교) */
  sortFn?: (a: T, b: T) => number;
  /** 정렬 방향 */
  align?: "left" | "center" | "right";
  /** 컬럼 너비 (CSS 값) */
  width?: string;
  /** 헤더/셀 추가 클래스 */
  className?: string;
}

export interface DataTableProps<T> {
  /** 테이블 데이터 배열 */
  data: T[];
  /** 컬럼 정의 배열 */
  columns: DataTableColumn<T>[];
  /** 행 고유 ID 추출 함수 (기본: `row.id` 또는 인덱스) */
  getRowId?: (row: T, index: number) => string;
  /** 외곽 보더 및 라운드 래퍼 표시 (기본 true; Figma borderless 예제는 false) */
  bordered?: boolean;
  /** 행 하단 구분선 표시 (Figma Show border, 기본 true) */
  showRowBorder?: boolean;
  /** 체크박스 행 선택 기능 활성화 */
  selectable?: boolean;
  /** 제어형 선택 행 ID 목록 */
  selectedIds?: string[];
  /** 선택 행 변경 콜백 */
  onSelectedIdsChange?: (ids: string[]) => void;
  /** 상단 검색 필터 활성화 */
  searchable?: boolean;
  /** 검색 입력창 placeholder */
  searchPlaceholder?: string;
  /** 커스텀 검색 매칭 함수 (없으면 모든 문자열/숫자 값 검색) */
  searchFilter?: (row: T, query: string) => boolean;
  /** 툴바 우측 슬롯 (필터 버튼, CSV 내보내기, 등록 버튼 등) */
  toolbarActions?: React.ReactNode;
  /** 페이지네이션 활성화 여부 */
  paginated?: boolean;
  /** 페이지당 행 수 (기본값: 5) */
  pageSize?: number;
  /** 로딩 상태 표시 */
  loading?: boolean;
  /** 빈 데이터 안내 문구 */
  emptyMessage?: React.ReactNode;
  /** 행 클릭 이벤트 */
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  getRowId,
  bordered = true,
  showRowBorder = true,
  selectable = false,
  selectedIds: controlledSelectedIds,
  onSelectedIdsChange,
  searchable = false,
  searchPlaceholder = "검색어를 입력하세요...",
  searchFilter,
  toolbarActions,
  paginated = false,
  pageSize = 5,
  loading = false,
  emptyMessage = "표시할 데이터가 없습니다.",
  onRowClick,
  className,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortState, setSortState] = React.useState<{
    id: string;
    direction: Exclude<TableSortDirection, false>;
  } | null>(null);
  const [internalSelectedIds, setInternalSelectedIds] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);

  const selectedIds =
    controlledSelectedIds !== undefined ? controlledSelectedIds : internalSelectedIds;

  const setSelectedIds = React.useCallback(
    (next: string[]) => {
      if (controlledSelectedIds === undefined) {
        setInternalSelectedIds(next);
      }
      onSelectedIdsChange?.(next);
    },
    [controlledSelectedIds, onSelectedIdsChange]
  );

  const resolveRowId = React.useCallback(
    (row: T, idx: number) => {
      if (getRowId) return getRowId(row, idx);
      if (typeof row.id === "string" || typeof row.id === "number") {
        return String(row.id);
      }
      return String(idx);
    },
    [getRowId]
  );

  // 1. 검색 필터링
  const filteredData = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) => {
      if (searchFilter) return searchFilter(row, q);
      return columns.some((col) => {
        const val = col.accessorFn
          ? col.accessorFn(row)
          : col.accessorKey
          ? row[col.accessorKey]
          : undefined;
        if (val == null) return false;
        return String(val).toLowerCase().includes(q);
      });
    });
  }, [data, searchQuery, searchFilter, columns]);

  // 2. 정렬
  const sortedData = React.useMemo(() => {
    if (!sortState) return filteredData;
    const col = columns.find((c) => c.id === sortState.id);
    if (!col) return filteredData;

    const factor = sortState.direction === "asc" ? 1 : -1;
    return [...filteredData].sort((a, b) => {
      if (col.sortFn) return col.sortFn(a, b) * factor;
      const valA = col.accessorFn
        ? col.accessorFn(a)
        : col.accessorKey
        ? a[col.accessorKey]
        : "";
      const valB = col.accessorFn
        ? col.accessorFn(b)
        : col.accessorKey
        ? b[col.accessorKey]
        : "";

      if (typeof valA === "number" && typeof valB === "number") {
        return (valA - valB) * factor;
      }
      return String(valA ?? "").localeCompare(String(valB ?? ""), "ko") * factor;
    });
  }, [filteredData, sortState, columns]);

  React.useEffect(() => {
    setPage(1);
  }, [searchQuery, data.length]);

  // 3. 페이지네이션 슬라이싱
  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleRows = paginated
    ? sortedData.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sortedData;

  const visibleRowIds = React.useMemo(
    () => visibleRows.map((row, i) => resolveRowId(row, i)),
    [visibleRows, resolveRowId]
  );

  const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);
  const allVisibleSelected =
    visibleRowIds.length > 0 && visibleRowIds.every((id) => selectedSet.has(id));
  const someVisibleSelected =
    visibleRowIds.some((id) => selectedSet.has(id)) && !allVisibleSelected;

  const handleToggleAll = (checked: boolean) => {
    if (checked) {
      const merged = Array.from(new Set([...selectedIds, ...visibleRowIds]));
      setSelectedIds(merged);
    } else {
      const visibleSet = new Set(visibleRowIds);
      setSelectedIds(selectedIds.filter((id) => !visibleSet.has(id)));
    }
  };

  const handleToggleRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(Array.from(new Set([...selectedIds, id])));
    } else {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    }
  };

  const handleSort = (colId: string) => {
    setSortState((prev) => {
      if (!prev || prev.id !== colId) return { id: colId, direction: "asc" };
      if (prev.direction === "asc") return { id: colId, direction: "desc" };
      return null;
    });
  };

  const colSpanCount = columns.length + (selectable ? 1 : 0);

  return (
    <div
      data-node-id="1999:9149"
      className={cn("flex w-full flex-col gap-sm", className)}
    >
      {/* 상단 툴바 */}
      {(searchable || toolbarActions) && (
        <div className="flex flex-wrap items-center justify-between gap-xs">
          {searchable ? (
            <div className="w-full max-w-xs">
              <Input
                inputSize="small"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<SearchIcon size={14} className="text-muted-foreground" />}
                clearable
                onClear={() => setSearchQuery("")}
              />
            </div>
          ) : (
            <div />
          )}
          {toolbarActions && (
            <div className="flex items-center gap-xs">{toolbarActions}</div>
          )}
        </div>
      )}

      {/* 테이블 본체 */}
      <Table bordered={bordered}>
        <TableHeader>
          <TableRow showBorder={showRowBorder} className="hover:bg-transparent">
            {selectable && (
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <div className="flex items-center">
                  <Checkbox
                    aria-label="전체 행 선택"
                    checked={allVisibleSelected}
                    indeterminate={someVisibleSelected}
                    onCheckedChange={handleToggleAll}
                  />
                </div>
              </TableHead>
            )}
            {columns.map((col) => (
              <TableHead
                key={col.id}
                align={col.align}
                sortable={col.sortable}
                sortDirection={
                  sortState?.id === col.id ? sortState.direction : false
                }
                onSort={col.sortable ? () => handleSort(col.id) : undefined}
                style={col.width ? { width: col.width } : undefined}
                className={col.className}
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading ? (
            Array.from({ length: Math.min(pageSize, 5) }).map((_, rowIdx) => (
              <TableRow
                key={`skeleton-${rowIdx}`}
                showBorder={showRowBorder}
                className="hover:bg-transparent"
              >
                {Array.from({ length: colSpanCount }).map((__, cellIdx) => (
                  <TableCell key={`sk-${rowIdx}-${cellIdx}`}>
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : visibleRows.length === 0 ? (
            <TableRow showBorder={false} className="hover:bg-transparent">
              <TableCell
                colSpan={colSpanCount}
                className="h-24 text-center text-sm text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            visibleRows.map((row, idx) => {
              const rowId = resolveRowId(row, idx);
              const isSelected = selectedSet.has(rowId);

              return (
                <TableRow
                  key={rowId}
                  selected={isSelected}
                  showBorder={showRowBorder}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(onRowClick && "cursor-pointer")}
                >
                  {selectable && (
                    <TableCell
                      className="w-2xl px-xs py-0 leading-none"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center">
                        <Checkbox
                          aria-label={`행 ${rowId} 선택`}
                          checked={isSelected}
                          onCheckedChange={(checked) =>
                            handleToggleRow(rowId, checked)
                          }
                        />
                      </div>
                    </TableCell>
                  )}
                  {columns.map((col) => {
                    const value = col.cell
                      ? col.cell(row, idx)
                      : col.accessorFn
                      ? (col.accessorFn(row) as React.ReactNode)
                      : col.accessorKey
                      ? (row[col.accessorKey] as React.ReactNode)
                      : null;
                    const description = col.descriptionFn
                      ? col.descriptionFn(row)
                      : undefined;

                    return (
                      <TableCell
                        key={col.id}
                        align={col.align}
                        description={description}
                        className={col.className}
                      >
                        {value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* 하단 푸터 (선택 상태 & 페이지네이션) */}
      {(selectable || paginated) && (
        <div className="flex flex-wrap items-center justify-between gap-xs px-2xs text-xs text-muted-foreground">
          <div>
            {selectable ? (
              <span>
                총 <strong className="font-medium text-foreground">{sortedData.length}</strong>건 중{" "}
                <strong className="font-medium text-foreground">{selectedIds.length}</strong>건 선택됨
              </span>
            ) : (
              <span>
                총 <strong className="font-medium text-foreground">{sortedData.length}</strong>건
              </span>
            )}
          </div>

          {paginated && (
            <div className="flex items-center gap-xs">
              <span className="font-mono text-xs">
                {safePage} / {totalPages} 페이지
              </span>
              <div className="flex items-center gap-2xs">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeftIcon size={14} />
                  이전
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  다음
                  <ChevronRightIcon size={14} />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

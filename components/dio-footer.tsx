import { NAVER_BLOG, NAVER_PLACE, SMARTSTORE, DAANGN, PHONE } from "@/lib/dio-content"

/** 메인·단지 제휴·드론 페이지 공통 푸터 */
export function DioFooter() {
  return (
    <footer className="d-footer">
      <div className="d-wrap">
        <div className="d-ft">
          <a className="d-logo d-logo-chip" href="/" aria-label="DIO 리빙앤디자인 홈">
            <img className="d-logo-img" src="/images/logo-mark.png" alt="DIO 리빙앤디자인" width={274} height={174} />
          </a>
          <nav aria-label="외부 채널">
            <a href={NAVER_BLOG} target="_blank" rel="noopener noreferrer">네이버 블로그</a>
            <a href={NAVER_PLACE} target="_blank" rel="noopener noreferrer">네이버 플레이스</a>
            <a href={SMARTSTORE} target="_blank" rel="noopener noreferrer">스마트스토어</a>
            <a href={DAANGN} target="_blank" rel="noopener noreferrer">당근마켓</a>
          </nav>
          <nav aria-label="지역 안내">
            <a href="/suwon">수원 창문청소</a>
            <a href="/yongin">용인 창문청소</a>
            <a href="/hwaseong">화성 창문청소</a>
            <a href="/osan">오산 창문청소</a>
            <a href="/pyeongtaek">평택 창문청소</a>
          </nav>
          <nav aria-label="홈케어 서비스">
            <a href="/services/screen-replacement">동탄 방충망 수리</a>
            <a href="/services/sash-repair">동탄 샷시 수리</a>
            <a href="/services/draft-proofing">동탄 방풍시공</a>
            <a href="/services/mold-removal">동탄 곰팡이 청소</a>
            <a href="/services/mattress-cleaning">동탄 매트리스 청소</a>
            <a href="/services/sofa-cleaning">동탄 소파 청소</a>
          </nav>
        </div>
        <p className="d-legal">
          디아이오리빙앤디자인 (DIO Living &amp; Design) · 대표 전주형 · 사업자등록번호 787-19-02131<br />
          경기 화성시 동탄구 동탄대로6길 13 B102-2-03호 · {PHONE}<br />
          DIO Living &amp; Design은 에코백스 제조사·공식 판매사와 무관한 독립 서비스입니다. © 2026
        </p>
      </div>
    </footer>
  )
}
